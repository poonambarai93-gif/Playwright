import {test} from "@playwright/test"

// interacting methods
test("methods1",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // fill
    await page.getByLabel('Name').fill("john")
    // type
    await page.getByPlaceholder('Enter your Email').type("john123@gmail.com")
    await page.getByPlaceholder("Enter your password").type("johnn1232")
    // click()
    await page.getByRole('button',{name:"Register"}).click()
})

// retriveing data method
test("method2",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // textContents()
    let text:string|null=await page.locator('//section[text()="Image"]').textContent()
    console.log(text)
    // alltextContents()
    let text2:string[]=await page.locator('[class="poppins text-[14px]"]').allTextContents()
    console.log(text2)
})

// verifying methods
 test.only("methods3",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    let result1:boolean=await page.locator('#domain_a').isVisible()
    console.log(result1);
    await page.locator('#domain_a').check()
    let result2:boolean=await page.locator('#domain_a').isChecked()
    console.log(result2);

 })