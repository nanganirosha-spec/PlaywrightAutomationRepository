import {test, expect} from '@playwright/test'

test("first playwright testcase", function show(){
    console.log("welcome to first playwright test case")
})
test("second playwright testcase", function(){
    console.log("welcome to seconf playwright test case")
})
test("second playwright tescase", () =>
{
    console.log("welcome to third playwright testcase")
})