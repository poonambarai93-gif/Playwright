import {chromium, test}from "@playwright/test"

test("setviewportsize",async({page})=>{
    await page.setViewportSize({width:500,height:800})
    await page.goto("https://www.flipkart.com/")
})

test("viewportsize",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    let viewport=await page.viewportSize()
    console.log(viewport);
})

test("title",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    let title1:string=await page.title()
    console.log(title1)
})

test("url",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    let url1:string=await page.url()
    console.log(url1)
})

test("browswe mwthod",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    // let cookies=await context.cookies()
    // console.log(cookies)                // []

    await page.goto("https://www.flipkart.com/")
    let cookies=await context.cookies()
    console.log(cookies)
})

test("launch",async()=>{
    let browser=await chromium.launch()
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://www.flipkart.com/")
})

test.only("screenshort",async({page})=>{
    await page.goto("https://www.flipkart.com/")

    // single ss
    // await page.screenshot({path:"screenshorts/homepage.png"})

    // multiple ss
    let time=await Date.now()
    await page.screenshot({path:`screenshorts/${time}.png`})
})