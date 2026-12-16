import{test} from "@playwright/test"

test("single dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    await page.locator('#select3').click() 
    //await page.locator('#select3').selectOption("India")
    await page.locator('#select3').selectOption({index:7})    
})

test.only("multiple dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
    await page.locator('#select-multiple-native').click()
    await page.locator('#select-multiple-native').selectOption(["Fjallraven - Foldsac...,Mens Casual Slim Fit..."])
    await page.locator('//button[text()="Add"]').click()
})

test("custom dropdown",async({page})=>{
    await page.goto("https://www.amazon.in/s?k=shoes&crid=55LMSF49XUH3&sprefix=shoes%2Caps%2C500&ref=nb_sb_noss_1")
    await page.locator('//span[@id="a-autoid-0-announce"]').click()
    await page.locator('//a[@class="a-dropdown-link"]').first().waitFor()
    let options=await page.locator('//a[@class="a-dropdown-link"]').all()
    for(let value of options){
        let text:string|null=await value.textContent()
        if(typeof text==="string"){
            if(text.includes("Best Sellers")){
                await value.click()
            }
        }
    }
})

test("Demo QA",async({page})=>{
    await page.goto("https://demoqa.com/select-menu")
    await page.locator('(//div[@class="css-19bb58m"])[1]').click()
    let select=await page.locator('(//div[@class="css-1xc3v61-indicatorContainer"])[1]').all()
    
})