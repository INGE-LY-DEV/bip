import asyncio,sys
from playwright.async_api import async_playwright
EXE=sys.argv[1]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=EXE); pg=await b.new_page(viewport={'width':1024,'height':1024})
    await pg.goto('file://'+__import__('os').getcwd()+'/src/app/ui/index.html')
    head="[...new DOMParser().parseFromString(skinSVG('robot'),'text/html').querySelectorAll('.head')][0].outerHTML"
    await pg.evaluate("""()=>{const h=%s;document.body.style.background='transparent';document.body.innerHTML=`<svg width=1024 height=1024 viewBox="0 0 1024 1024"><path d="M285 100h454a185 185 0 0 1 185 185v395L680 924H285a185 185 0 0 1-185-185V285a185 185 0 0 1 185-185z" fill="#FFDB66"/><g transform="translate(86,150) scale(4.85)">${h}</g><path d="M924 680 680 924V740a60 60 0 0 1 60-60z" fill="#E9B93A"/></svg>`}"""%head)
    await pg.add_style_tag(content='svg *{animation:none!important}')
    await pg.screenshot(path='build/icon.png',omit_background=True)
    for s,n in((18,'src/app/trayTemplate.png'),(36,'src/app/trayTemplate@2x.png')):
      await pg.set_viewport_size({'width':s,'height':s})
      await pg.evaluate("""s=>{document.body.innerHTML=`<svg style="display:block" width=${s} height=${s} viewBox="0 0 18 18"><path fill-rule="evenodd" d="M8.3 3.6V2.3a1 1 0 1 1 1.400 0v1.300H12a4 4 0 0 1 4 4V11a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V7.600a4 4 0 0 1 4-4zM6.500 7.300a1.100 1.100 0 0 0-1.100 1.100v1.400a1.100 1.100 0 0 0 2.200 0V8.400a1.100 1.100 0 0 0-1.100-1.100zM11.500 7.300a1.100 1.100 0 0 0-1.100 1.100v1.400a1.100 1.100 0 0 0 2.200 0V8.400a1.100 1.100 0 0 0-1.100-1.100z"/></svg>`}""",s)
      await pg.screenshot(path=n,omit_background=True)
    await b.close()
asyncio.run(main())
