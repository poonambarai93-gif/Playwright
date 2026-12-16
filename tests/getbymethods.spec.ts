import {test}from "@playwright/test"
test("method1",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
// getByLabel
await page.getByLabel('Name').fill("poonam")
await page.getByLabel('Email Id').fill("poonam@gmail.com")
// getByPlaceholder
await page.getByPlaceholder('Enter your password').fill("poonam123")
// getByRole
await page.getByRole('button',{name:"Register"}).click
})

test("method2",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/image/linkImage?sublist=1")
    // getByAltText
    await page.getByAltText('broken image').first().click()
    await page.getByAltText('broken image').last().click()
    await page.getByAltText('broken image').nth(2).click()

    // getBytitle
    await page.getByTitle("Kid's clothing").click()
})
test("method3",async({page})=>{
// getByText()
await page.goto("https://demoapps.qspiders.com/ui/image/linkImage?sublist=1")
await page.getByText("Similar Images").click()
})

test.only("testid",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId("username").fill("POONAM")
})