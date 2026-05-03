import{test,expect} from'@playwright/test'
import dotenv from 'dotenv'

//load env file

dotenv.config({path:'test_data/.env'})

const url=process.env.url as string
const username=process.env.username as string
const password=process.env.password as string
const IncorrectUser=process.env.IncorrectUser as string

test('Valid Login Functionality', async({page})=>{
  await page.goto(url)
  await page.getByPlaceholder('Username').fill(username)
  await page.getByPlaceholder('Password').fill(password)
  await page.locator('#login-button').click()

})

test('Invalid Login Functionality', async({page})=>{
  await page.goto(url)
  await page.getByPlaceholder('Username').fill(IncorrectUser)
  await page.getByPlaceholder('Password').fill(password)
  await page.locator('#login-button').click()

  //assertion

  const error_message = await page.getByText('Epic sadface: Sorry, this user has been locked out.',{exact:true})
  await expect(error_message).toBeVisible()
  await expect(error_message).toHaveText('Epic sadface: Sorry, this user has been locked out.')
})
