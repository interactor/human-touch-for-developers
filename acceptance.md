# 회의실에 몇 번 나타났나요? · How many displays?

[개발 지시](week-8.md#찾아-달라고-했는데) · [Original exercise](english.md#i-asked-you-to-find-it)

먼저 내 합격 기준을 정하세요. 아래는 한 사용자가 한 질문을 한 회의실에 보내는 가상 모형입니다. 종이에서는 전송 횟수와 표시 횟수에 따로 금을 그으세요. 같은 번호의 답장이 늦어도 금이 더 생기나요?

Set your own criteria first. This fictional model follows one person, question and room. On paper, tally sends and displays separately. Does a late reply add a mark?

<details>
<summary>선택 · Python 3로 실행하기 / Optional Python 3 check</summary>

코드만 복사해 Python 3에서 실행하세요. 같은 본인이 상태만 조회할 수 있다고 가정합니다. 허용 여부와 만료 여부는 시험 입력입니다. 실패가 확정되면 그 번호는 닫습니다. 다시 보내려면 새 결정과 새 번호가 필요합니다. 이미 쓴 번호로 같은 요청이 오면 상태만 돌려줍니다. 이 모형에서는 본인이 언제든 표시를 중단할 수 있다고 가정합니다. 실제 인증, 동시 실행, 기기의 삭제나 접근성을 시험하지 않습니다.

Run the code alone with Python 3. Assume the same person can still check status without seeing content. Permission and expiry are test inputs. A confirmed failure closes that ID. A new attempt requires a fresh decision and ID. Repeating the same request under an existing ID only returns its state. The model assumes the same person can always stop the display. This does not test authentication, concurrent calls, actual removal from a device or accessibility.

```python
note = ("reader", "question", 2, "room A")
requests = {}
shows = []

def lookup(request_id):
    return requests[request_id][1] if request_id in requests else "unknown"

def send(request_id, target, permit=None, expired=False, failed=False):
    if request_id in requests:
        original, state = requests[request_id]
        return state if original == target else "conflict"
    if expired or target != permit:
        return "blocked"
    state = "not sent" if failed else "sent"
    requests[request_id] = (target, state)
    return state

def device(request_id, action, permit=None, expired=False):
    if request_id not in requests:
        return "unknown"
    target, state = requests[request_id]
    if action == "display" and state == "sent":
        if expired or target != permit:
            requests[request_id] = (target, "blocked")
            return
        shows.append(target)
        requests[request_id] = (target, "displayed")
    if action == "remove" and state in ("sent", "displayed"):
        requests[request_id] = (target, "removed")

assert send(1, note) == "blocked"                 # read only
assert send(1, note, note, expired=True) == "blocked"
edit = ("reader", "question", 3, "room A")
assert send(1, edit, note) == "blocked"
assert send(1, note, note, failed=True) == "not sent"
assert lookup(1) == send(1, note, note) == "not sent"
device(1, "remove")
assert lookup(1) == "not sent"
assert device(99, "display") == lookup(99) == "unknown"
assert send(4, note, note) == "sent"
device(4, "display", note, expired=True)
assert lookup(4) == "blocked" and not shows
assert send(2, note, note) == "sent"
device(2, "remove")                              # cancel before display
device(2, "display", note)
assert not shows
assert send(3, note, note) == "sent"             # reply lost
assert lookup(3) == "sent"
assert send(3, note, note) == "sent"
assert send(3, edit, edit) == "conflict"
device(3, "display", note)
device(3, "display", note)
assert lookup(3) == "displayed" and shows == [note]
device(3, "remove")
assert send(3, note, note, expired=True) == "removed"
device(3, "display", note)
assert lookup(3) == "removed" and shows == [note]
print("displays", len(shows), "current", lookup(3))
```

예상 출력은 `displays 1 current removed`입니다. 중단 뒤에도 과거의 표시 횟수는 남습니다. 다시 열 수 없는지 직접 확인할 사람은 누구인가요?

Expect `displays 1 current removed`. Removal preserves the count of earlier displays. Who will verify that the note can no longer be opened?

</details>
