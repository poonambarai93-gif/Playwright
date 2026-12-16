import{test}from "@playwright/test"

test("keyboard method1",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

    // fill
    await page.locator('#name').fill("johny")
    //await page.locator('#name').click()
    // await page.keyboard.fill("johny")    
    // !fill cannot be used on keyboard

    //*type
    // await page.locator('#email').type("johnny123@gmail.com")
     await page.locator('#email').click()
     await page.keyboard.type("johny123@gmail.com")

    //*insertText
     // await page.locator('#password').insertText()
    //  !inserttext cannot be used on the locator
    await page.locator('#password').click()
    await page.keyboard.insertText("johny123") 
})

test("method2",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
     await page.locator('#name').fill("johny")

    //*down and up
    await page.keyboard.down("Space") 
    await page.keyboard.up("Space") 
    await page.keyboard.down("M") 
    await page.keyboard.up("M") 
    await page.keyboard.down("R")  
    await page.keyboard.up("R")  
    await page.locator('#email').click()
    await page.keyboard.type("johny123@gmail.com")
    
    // *press
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Control+V")


})