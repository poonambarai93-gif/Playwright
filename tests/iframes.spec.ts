import{test} from "@playwright/test"

test("iframe",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/frames?sublist=0")
    //await page.locator('#username').fill("poonam")

    let frame1=await page.frameLocator('//iframe')
    await frame1.locator('#username').fill("poonam")
    await frame1.locator('#password').fill("poonam123")

    let mainframe=await page.mainFrame()
    await mainframe.locator('')
})

test("nested iframe",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/frames/nested?sublist=1")
    let frame1=await page.frameLocator('(//iframe)[1]')
    let frame2=await frame1.frameLocator('((//div[@class="form_container"])[2]/child::iframe)')
    await frame2.locator('#email').fill("poonam123@gmail.com")
})