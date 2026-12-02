import {test,expect} from '@playwright/test'
import {readFile} from 'node:fs/promises'
import {resolve,sep,extname} from 'node:path'

test('production build at a repository subpath serves only storefront assets until analytics opens',async({page})=>{
 const base='http://pages.local/PixelMerch/', root=resolve('dist'), requests:string[]=[]
 const types:Record<string,string>={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.csv':'text/csv','.webp':'image/webp','.svg':'image/svg+xml'}
 await page.route('http://pages.local/**',async route=>{
   const path=decodeURIComponent(new URL(route.request().url()).pathname)
   requests.push(path)
   if(!path.startsWith('/PixelMerch/'))return route.fulfill({status:404})
   const file=resolve(root,path.slice('/PixelMerch/'.length)||'index.html')
   if(!file.startsWith(root+sep))return route.fulfill({status:403})
   try{return await route.fulfill({body:await readFile(file),contentType:types[extname(file)]})}catch{return route.fulfill({status:404})}
 })
 await page.goto(base+'#/product/tee')
 await expect(page.getByRole('heading',{name:'Pixel Essential Tee'})).toBeVisible()
 await expect(page.locator('.detail-photo img')).toHaveJSProperty('complete',true)
 expect(await page.locator('.detail-photo img').evaluate((image:HTMLImageElement)=>image.naturalWidth)).toBeGreaterThan(0)
 expect(requests.some(p=>p.includes('/assets/Dashboard-'))).toBe(false)
 await page.getByRole('link',{name:'Merch Intelligence 2.0'}).click()
 await expect(page.getByRole('heading',{name:'Executive overview'})).toBeVisible()
 expect(requests.some(p=>p.includes('/assets/Dashboard-'))).toBe(true)
 expect(requests.every(p=>p.startsWith('/PixelMerch/'))).toBe(true)
})
