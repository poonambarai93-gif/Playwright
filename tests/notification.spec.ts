import{test} from "@playwright/test"

test("notification",async({browser})=>{
    let context=await browser.newContext({permissions:["notifications","microphone"]})
    let page=await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
    await page.locator('#browNotButton').click()

    // let result=await page.evaluate(async()=>{
    //     return Notification.requestPermission()
    // })
    // console.log(`Permissions are:${result}`);

    //! to clear the permissions
    await context.clearPermissions()
    let result=await page.evaluate(async()=>{
        return Notification.requestPermission()
    }) 
    console.log(`Permissions are:${result}`);
})