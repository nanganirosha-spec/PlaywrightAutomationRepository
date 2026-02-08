const {test,except} = require('@playwright/test') 
const { log } = require('console')
test("first playwright testcase", async function display(){
    await console.log("welcome to 1st playwright test case")
})

test("second playwright testcase", async function(){
    await console.log("welcome to 2nd playwright testcase")
})

test("third playwright testcase", async ()=>{
    await console.log("welcome to 3rd playwright testcase");
    
})