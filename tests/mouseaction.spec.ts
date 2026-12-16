import {test} from "@playwright/test"

// *CLICK
test("click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    await page.getByRole('button',{name:"Yes"}).click()
})

//*RIGHT CLICK 
test("right click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    await page.getByRole('button',{name:"Right Click"}).click({button:"right"})
}) 

//*double Click 
test("double click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
    await page.getByRole('button',{name:"No"}).dblclick()
}) 

//*hover
 test("hover",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0")
    await page.locator('//img[@src="/assets/message-hint-nbRmWGWf.png"]').hover()
}) 

//*down and up
  test("down and up",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
    await page.locator('#circle').hover()
    await page.mouse.down()
    await page.waitForTimeout(3000)
    await page.mouse.up()
}) 

//*scrollIntoViewIfNeeded
 test("scrollIntoViewIfNeeded",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    await page.locator('[type="checkbox"]').scrollIntoViewIfNeeded()
}) 

//* drag and drop
test("drag and drop",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    let source=await page.locator('//div[text()="Mobile Charger"]')
    let target=await page.locator('//div[text()="Mobile Accessories"]/parent::div')
    await source.dragTo(target)
}) 