import {readFileSync} from 'node:fs'
import {parseHTML} from 'linkedom'
import {chapters,files,render} from './course.mjs'
export const index={}, pages={}, sources={}
const {document}=parseHTML('<html><body></body></html>')
for(const file of Object.keys(files)){
  const source=readFileSync((process.env.COURSE || '../src')+'/'+file,'utf8').replaceAll('\r\n','\n')
  sources[file]=source
  for (const page of chapters(document,file,source,index,html=>html)) pages[page.key]=page
}
for(const page of Object.values(pages)) Object.assign(page,render(page,index))
