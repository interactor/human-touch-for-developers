"""Private notes for one reader on a personal POSIX account."""
import argparse
import fcntl
import os
from pathlib import Path
import re
import stat
import sys
import tempfile

ROOT = Path.home().resolve() / ".human-touch-coach"
FILES = ("PROFILE", "PROGRESS", "JUDGMENT")
CONSENT = ROOT / "consent"
VERSION = "local-notes-v1\n"


def private(path, directory=False):
    info = path.lstat()
    kind = stat.S_ISDIR if directory else stat.S_ISREG
    if (not kind(info.st_mode) or info.st_uid != os.getuid()
            or info.st_mode & 0o077 or (not directory and info.st_nlink != 1)):
        raise SystemExit("Unsafe location or permissions. Stopped.")


def create(path, text):
    with path.open("x", encoding="utf-8") as out:
        out.write(text)


def run(args):
    os.umask(0o077)
    if any((p / ".git").exists() for p in ROOT.parents):
        raise SystemExit("Home inside a repository. Stopped.")
    if args.action == "enable":
        ROOT.mkdir(exist_ok=True)
    elif not ROOT.exists():
        raise SystemExit("No consent")
    private(ROOT, True)
    if (ROOT / ".git").exists():
        raise SystemExit("Notes folder is a repository. Stopped.")
    directory = os.open(ROOT, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        fcntl.flock(directory, fcntl.LOCK_EX)
        manage(args)
    finally:
        os.close(directory)


def manage(args):
    if args.action == "disable":
        CONSENT.unlink(missing_ok=True)
        return
    if args.action == "enable":
        for name in FILES:
            path = ROOT / (name + ".md")
            if path.exists():
                private(path)
            else:
                create(path, "# " + name + "\n")
        if not CONSENT.exists():
            create(CONSENT, VERSION)
    if not CONSENT.exists():
        raise SystemExit("No consent")
    private(CONSENT)
    if CONSENT.read_text(encoding="utf-8") != VERSION:
        raise SystemExit("Unknown consent")
    if args.action == "enable":
        return
    path = ROOT / (args.file + ".md")
    private(path)
    text = path.read_text(encoding="utf-8")
    if args.action == "read":
        print(text, end="")
        return
    if not re.fullmatch(r"[a-z0-9-]{1,64}", args.key):
        raise SystemExit("Invalid key")
    prefix = "- [" + args.key + "] "
    lines = text.splitlines(keepends=True)
    matches = [i for i, line in enumerate(lines) if line.startswith(prefix)]
    value = "" if args.action == "delete" else sys.stdin.read().strip()
    if args.action != "delete" and (not value or len(value.splitlines()) != 1):
        raise SystemExit("Expected one line")
    entry = prefix + value + "\n"
    if args.action == "add":
        if entry in lines:
            return
        if matches:
            raise SystemExit("Key already exists")
        lines.append(("" if text.endswith("\n") else "\n") + entry)
    else:
        if len(matches) != 1:
            raise SystemExit("Expected one matching entry")
        lines[matches[0]] = "" if args.action == "delete" else entry
    with tempfile.TemporaryDirectory(dir=ROOT) as folder:
        updated = Path(folder) / path.name
        create(updated, "".join(lines))
        os.replace(updated, path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    commands = parser.add_subparsers(dest="action", required=True)
    for action in ("enable", "disable", "read", "add", "correct", "delete"):
        command = commands.add_parser(action)
        if action not in ("enable", "disable"):
            command.add_argument("file", choices=FILES)
        if action in ("add", "correct", "delete"):
            command.add_argument("key")
    try:
        run(parser.parse_args())
    except (OSError, UnicodeError) as error:
        raise SystemExit(type(error).__name__ + ": check local access and file format")
