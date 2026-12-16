import{test} from "@playwright/test"

test("pagefixture",async({page})=>{
    await page.goto("https://www.flipkart.com/")
})

test("browser fixture",async({browser})=>{
      let context=await browser.newContext()
      let page=await context.newPage() 
      await page.goto("https://www.flipkart.com/")
})
test.only("browserfixtureName",async({browser,browserName})=>{
      let context=await browser.newContext()
      let page1=await context.newPage() 
      await page1.goto("https://www.flipkart.com/")
      console.log(browserName)
})

