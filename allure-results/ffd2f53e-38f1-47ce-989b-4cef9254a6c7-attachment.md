# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ClientAppPO.spec.ts >> @Web Login to Complete Order 
- Location: tests\ClientAppPO.spec.ts:49:1

# Error details

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('.action__submit')
    - locator resolved to <a _ngcontent-vyk-c40="" class="btnn action__submit ng-star-inserted">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="ta-backdrop" _ngcontent-vyk-c37=""></div> from <div _ngcontent-vyk-c40="" class="user__address">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="ta-backdrop" _ngcontent-vyk-c37=""></div> from <div _ngcontent-vyk-c40="" class="user__address">…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    18 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div class="ta-backdrop" _ngcontent-vyk-c37=""></div> from <div _ngcontent-vyk-c40="" class="user__address">…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
      - /url: /hyd-qa-summit
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart 1" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
          - generic [ref=e22]: "1"
      - listitem [ref=e23] [cursor=pointer]:
        - button "Sign Out" [ref=e24]:
          - generic [aria-hidden] [ref=e25]: 
          - text: Sign Out
  - generic [ref=e28]:
    - generic [ref=e32]:
      - generic [ref=e33]: ZARA COAT 3
      - generic [ref=e34]: $ 11500
      - generic [ref=e35]: "Quantity: 1"
      - list [ref=e37]:
        - listitem [ref=e38]: Apple phone
    - generic [ref=e41]:
      - generic [ref=e42]: Payment Method
      - generic [ref=e43]:
        - generic [ref=e44] [cursor=pointer]: Credit Card
        - generic [ref=e45] [cursor=pointer]: Paypal
        - generic [ref=e46] [cursor=pointer]: SEPA
        - generic [ref=e47] [cursor=pointer]: Invoice
      - generic [ref=e48]:
        - generic [ref=e49]:
          - generic [ref=e50]: Personal Information
          - generic [ref=e52]:
            - generic [ref=e54]:
              - generic [ref=e55]: Credit Card Number
              - textbox [ref=e56]: 4542 9931 9292 2293
            - generic [ref=e57]:
              - generic [ref=e58]:
                - generic [ref=e59]: Expiry Date
                - combobox [ref=e60]:
                  - option "01" [selected]
                  - option "02"
                  - option "03"
                  - option "04"
                  - option "05"
                  - option "06"
                  - option "07"
                  - option "08"
                  - option "09"
                  - option "10"
                  - option "11"
                  - option "12"
                - combobox [ref=e61]:
                  - option "01"
                  - option "02"
                  - option "03"
                  - option "04"
                  - option "05"
                  - option "06"
                  - option "07"
                  - option "08"
                  - option "09"
                  - option "10"
                  - option "11"
                  - option "12"
                  - option "13"
                  - option "14"
                  - option "15"
                  - option "16" [selected]
                  - option "17"
                  - option "18"
                  - option "19"
                  - option "20"
                  - option "21"
                  - option "22"
                  - option "23"
                  - option "24"
                  - option "25"
                  - option "26"
                  - option "27"
                  - option "28"
                  - option "29"
                  - option "30"
                  - option "31"
              - generic [ref=e62]:
                - generic [ref=e63]: CVV Code ?
                - textbox [ref=e64]
            - generic [ref=e66]:
              - generic [ref=e67]: Name on Card
              - textbox [active] [ref=e68]: Nilay
            - generic [ref=e69]:
              - generic [ref=e70]:
                - generic [ref=e71]: Apply Coupon
                - textbox [ref=e72]
              - button "Apply Coupon" [ref=e75] [cursor=pointer]
        - generic [ref=e76]:
          - generic [ref=e77]: Shipping Information
          - generic [ref=e79]:
            - generic [ref=e80]: abcdefg1234@gmail.com
            - textbox [ref=e81]: abcdefg1234@gmail.com
            - generic [ref=e83]:
              - textbox "Select Country" [ref=e84]: ind
              - generic [ref=e85]:
                - button " British Indian Ocean Territory" [ref=e87] [cursor=pointer]:
                  - generic [ref=e88]:
                    - generic [ref=e89]: 
                    - text: British Indian Ocean Territory
                - button " India" [ref=e90] [cursor=pointer]:
                  - generic [ref=e91]:
                    - generic [ref=e92]: 
                    - text: India
                - button " Indonesia" [ref=e93] [cursor=pointer]:
                  - generic [ref=e94]:
                    - generic [ref=e95]: 
                    - text: Indonesia
            - generic [ref=e96]: Place Order
```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | 
  3  | export class PaymentPage{
  4  |     readonly page: Page
  5  |     readonly countryTextBox: Locator
  6  |     readonly dropdown : Locator
  7  |     readonly placeOrderButton : Locator
  8  |     readonly nameTextBox: Locator
  9  |     readonly shippingMailId : Locator
  10 | 
  11 | 
  12 |     constructor(page: Page){
  13 |         this.page = page
  14 |         this.countryTextBox = page.getByPlaceholder("Select Country")
  15 |         this.dropdown = page.locator(".ta-results")
  16 |         this.nameTextBox = page.locator(".form__cc").locator("div",{hasText:"Name on Card "}).locator("input")
  17 |         this.placeOrderButton = page.locator(".action__submit")
  18 |         this.shippingMailId = page.locator(".payment__shipping label")
  19 |     }
  20 | 
  21 |     async paymentProcess(shortCountry: string, countryName: string, name: string){
  22 |         await this.countryTextBox.pressSequentially(shortCountry, {delay:100})
  23 |         await this.dropdown.waitFor()
  24 |         const optionsCount = await this.dropdown.locator("button").count();
  25 |         for(let i=0; i< optionsCount ; i++){
  26 |             let optionText = await this.dropdown.locator("button").nth(i).textContent()
  27 |             //await this.dropdown.waitFor()
  28 |             console.log(optionText)
  29 |             if(optionText?.trim() === countryName)
  30 |             {
  31 |                 await this.dropdown.locator("button").nth(i).click()
  32 |                 break;
  33 |             }
  34 |         }
  35 |         
  36 |         await this.nameTextBox.fill(name)
> 37 |         await this.placeOrderButton.click();
     |                                     ^ TimeoutError: locator.click: Timeout 10000ms exceeded.
  38 |     }
  39 | }
```