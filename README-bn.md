# Alfidex – ওয়েবসাইট সেটআপ গাইড (সহজ বাংলায়)

**Shop Smart, Live Better.**

## ফোল্ডারে কী আছে
- `index.html` – দোকানের মূল পেজ (কার্ট ও চেকআউটসহ)
- `admin.html` – অ্যাডমিন প্যানেল (alfidex.com/admin.html)
- `css/style.css` – ডিজাইন ও রং
- `js/config.js` – **শুধু এই ফাইলে** Supabase-এর দুটি তথ্য বসবে
- `js/app.js`, `js/admin.js`, `js/db.js` – ওয়েবসাইটের কাজ
- `supabase/schema.sql` – ডেটাবেস ও নিরাপত্তার নিয়ম
- `assets/` – আপনার লোগো

যতক্ষণ Supabase যুক্ত না হচ্ছে, সাইটে DEMO পণ্য দেখাবে এবং অর্ডার নেওয়া যাবে না।

## ধাপ ১: Supabase (ডেটাবেস) – ফ্রি
1. supabase.com-এ ফ্রি অ্যাকাউন্ট খুলে **New project** বানান। একটি ডেটাবেস পাসওয়ার্ড দিন (নিজে সংরক্ষণ করুন)।
2. বাঁ পাশে **SQL Editor** > New query। `supabase/schema.sql` ফাইলের পুরো লেখা কপি-পেস্ট করে **Run** চাপুন।
3. **Authentication > Providers > Email**: "Confirm email" বন্ধ করুন এবং **Authentication > Sign In / Providers** থেকে নতুন সাইন-আপ (Allow new users to sign up) **বন্ধ** করুন। এতে অন্য কেউ অ্যাকাউন্ট খুলতে পারবে না।
4. **Authentication > Users > Add user > Create new user**:
   - Email: `আপনার-মোবাইল-নম্বর@admin.alfidex.com` (যেমন `01XXXXXXXXX@admin.alfidex.com`, নম্বরটি আপনার নিজের, শুধু সংখ্যা)
   - Password: আপনার নিজের বানানো শক্ত পাসওয়ার্ড
   - "Auto Confirm User" চালু করুন।
   লগইনের সময় আপনি শুধু মোবাইল নম্বর ও পাসওয়ার্ড লিখবেন।
5. **Project Settings > API** থেকে `Project URL` ও `anon public` key কপি করুন। এই দুটি `js/config.js`-এ বসান। **`service_role` key কখনো কোথাও দেবেন না।**

## ধাপ ২: GitHub-এ কোড রাখা
1. github.com-এ ফ্রি অ্যাকাউন্ট > **New repository** (নাম `alfidex`, Private রাখা ভালো)।
2. **uploading an existing file** লিংকে গিয়ে ZIP খুলে পাওয়া সব ফাইল ও ফোল্ডার টেনে ছেড়ে দিন > **Commit changes**।

## ধাপ ৩: Cloudflare Pages-এ চালু করা – ফ্রি
1. cloudflare.com-এ ফ্রি অ্যাকাউন্ট > **Workers & Pages > Create > Pages > Connect to Git**, আপনার `alfidex` রিপোজিটরি বাছুন।
2. Build command ফাঁকা রাখুন, output directory ফাঁকা বা `/`। **Save and Deploy**।
3. চালু হলে `xxxx.pages.dev` লিংকে সাইট দেখা যাবে।

## ধাপ ৪: alfidex.com যুক্ত করা
1. Pages প্রজেক্টে **Custom domains > Set up a custom domain** > `alfidex.com`।
2. ডোমেইন যেখান থেকে কিনেছেন, সেখানে Nameserver Cloudflare-এর দেওয়া দুটি Nameserver-এ বদলাতে হতে পারে (Cloudflare ধাপে ধাপে দেখাবে)। ১ ঘণ্টা থেকে ২৪ ঘণ্টা লাগতে পারে। সার্টিফিকেট (https) নিজে থেকেই হয়।

## অ্যাডমিন প্যানেল ব্যবহার
`alfidex.com/admin.html` > মোবাইল নম্বর ও পাসওয়ার্ড > লগইন।
- **অর্ডার:** সব অর্ডার, ড্রপডাউন থেকে স্ট্যাটাস পরিবর্তন
- **পণ্য:** নতুন পণ্য, ছবি, দাম, স্টক, এডিট, ডিলিট
- **ডেলিভারি চার্জ:** ঢাকার ভেতরে/বাইরে
DEMO পণ্য মুছে আসল পণ্য যোগ করুন। (ডেটাবেসে কোনো DEMO পণ্য আগে থেকে নেই।)

## নিরাপত্তা
- ক্রেতারা শুধু অর্ডার জমা দিতে পারে, অর্ডার বা অন্যের তথ্য দেখতে পারে না।
- দাম ও ডেলিভারি চার্জ সার্ভার নিজে হিসাব করে।
- অ্যাডমিন পাসওয়ার্ড Supabase-এ এনক্রিপ্টেড থাকে, কোডে নেই।
- নতুন ডেভেলপারকে এই ফোল্ডার ও Supabase-এর অ্যাক্সেস দিলেই সে সাইট চালাতে পারবে।

## জানা সীমাবদ্ধতা
- ফ্রি Supabase প্রজেক্ট অনেকদিন ব্যবহার না হলে সাময়িক বন্ধ হতে পারে।
- WhatsApp-এ অর্ডারের তথ্য স্বয়ংক্রিয় যায় না। অর্ডারের পর ক্রেতা বাটনে চাপ দিলে মেসেজ তৈরি হয়। আসল রেকর্ড ডেটাবেসেই থাকে।
