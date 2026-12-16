import {test} from "@playwright/test"

test.only("file upload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

//*singlefileupload
    await page.locator("#singleFileInput").setInputFiles("C:/Users/POONAM/OneDrive/Desktop/tests/file/Selenium NOTES (1).pdf") 
    await page.getByRole('button',{name:"Upload Single File"}).click()

//*to clear the file
    await page.locator("#singleFileInput").setInputFiles([]) 
})

//*multiple files upload
test("multiple files upload",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/")
     await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/POONAM/OneDrive/Desktop/tests/file/Selenium NOTES (1).pdf","C:/Users/POONAM/OneDrive/Desktop/tests/file/final report(13)new.pdf"])
     await page.getByRole('button',{name:"Upload Multiple Files"}).click()

//*to clear the file
    await page.locator("#singleFileInput").setInputFiles([]) 
})

//*Download
test.only("download",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("jsnkmdnsm")
    await page.locator("#downloadButton").click()

})  