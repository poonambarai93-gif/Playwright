import{chromium,test}from"@playwright/test"

test.only("url",async({page})=>{
await page.goto("https://www.flipkart.com/")
await page.locator('//span[@role="button"]').click()
await page.locator('(//input[@class="nw1UBF v1zwn26"])[1]').fill("samsung")
await page.locator('(//button[@class="XFwMiH"])[1]').click()
for(let i=0;i<=24;i++){
let product=await page.locator(`(//div[@class='RG5Slk'])[${i+1}]`).textContent()
let price=await page.locator(`(//div[@class='hZ3P6w DeU9vF'])[${i+1}]`).textContent()
    console.log(`product name is ${product} price is ${price}`);
}
})

//second task

test("task2", async ({page}) => {

    await page.goto("https://www.prokabaddi.com/teams");

    // Locate all team names
    let teams = page.locator(".card-text");

    // Get total team count
    let count = await teams.count();

    console.log("Total Teams:", count);

    // Print all team names
    for(let i = 0; i < count; i++) {

        let teamName = await teams.nth(i).innerText();

        console.log("Team Name:", teamName.trim());
    }

});
