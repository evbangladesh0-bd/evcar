// data.js — evcar.bd starter data (prices are approximate, taken from Bangladeshi press reports; confirm with showrooms)
// Fields: price in BDT, range in km (manufacturer claim, 0 = unknown), battery kWh (0 = unknown), power kW (0 = unknown)
var BIKES = [
  { id:'byd-seal-5', brand:'BYD', name:'Seal 5 DM-i', type:'PHEV', body:'Sedan', price:3500000, range:1000, battery:0, power:154,
    desc:'সুপার প্লাগ-ইন হাইব্রিড সেডান — ১.৫ লিটার ইঞ্জিন ও ব্লেড ব্যাটারি। কোম্পানির দাবি অনুযায়ী ফুল ট্যাংক ও ফুল চার্জে সম্মিলিত রেঞ্জ ১,০০০ কিমি পর্যন্ত।' },
  { id:'byd-sealion-5', brand:'BYD', name:'Sealion 5', type:'PHEV', body:'SUV', price:4790000, range:1000, battery:12.9, power:156,
    desc:'DM-i সুপার প্লাগ-ইন হাইব্রিড SUV। পিওর ইলেকট্রিক মোডে প্রায় ৭১ কিমি এবং সম্মিলিত রেঞ্জ ১,০০০ কিমি পর্যন্ত (কোম্পানির দাবি)। ব্যাটারিতে ৮ বছর/১,৬০,০০০ কিমি ওয়ারেন্টি (শর্ত প্রযোজ্য)।' },
  { id:'byd-seal-6', brand:'BYD', name:'Seal 6', type:'EV', body:'Sedan', price:4890000, range:410, battery:46.08, power:95,
    desc:'পূর্ণ ইলেকট্রিক সেডান — রিয়ার-হুইল ড্রাইভ, ৪৬.০৮ kWh ব্লেড ব্যাটারি। এক চার্জে ৪১০ কিমি পর্যন্ত রেঞ্জ (কোম্পানির দাবি)।' },
  { id:'byd-atto-3', brand:'BYD', name:'Atto 3', type:'EV', body:'SUV', price:5590000, range:420, battery:60.48, power:150,
    desc:'পূর্ণ ইলেকট্রিক SUV — ৬০.৪৮ kWh ব্যাটারি ও ১৫০ kW মোটর। বাংলাদেশে ইভি জনপ্রিয় করে তোলা মডেলগুলোর একটি। রেঞ্জ কোম্পানির দাবি অনুযায়ী (WLTP)।' },
  { id:'byd-sealion-6-awd', brand:'BYD', name:'Sealion 6 AWD', type:'PHEV', body:'SUV', price:7190000, range:0, battery:0, power:0,
    desc:'অল-হুইল-ড্রাইভ সুপার প্লাগ-ইন হাইব্রিড SUV। পিওর ইলেকট্রিক মোডে ১২৮ কিমি পর্যন্ত রেঞ্জ এবং ১.৫ লিটার টার্বো ইঞ্জিন।' },
  { id:'deepal-s05', brand:'Deepal', name:'S05', type:'PHEV', body:'SUV', price:4950000, range:1234, battery:0, power:0,
    desc:'প্লাগ-ইন হাইব্রিড SUV। সম্মিলিত রেঞ্জ ১,২৩৪ কিমি পর্যন্ত, পিওর ইলেকট্রিকে ১৫৮ কিমি পর্যন্ত (কোম্পানির দাবি)। ইভি মোটর ও ব্যাটারিতে ৮ বছর ওয়ারেন্টি (শর্ত প্রযোজ্য)।' },
  { id:'deepal-s07', brand:'Deepal', name:'S07', type:'EV', body:'SUV', price:5700000, range:0, battery:0, power:0,
    desc:'মিড-সাইজ ইলেকট্রিক SUV — প্যানোরামিক সানরুফ, রিয়ার টাচ-স্ক্রিন এসি কন্ট্রোল ও পাওয়ার সিট।' },
  { id:'mg-s6-ev', brand:'MG', name:'S6 EV', type:'EV', body:'SUV', price:5490000, range:0, battery:0, power:0,
    desc:'MG-র ইলেকট্রিক SUV। পরিচিতিমূলক অফারে প্রথম ১০০ ইউনিটের দাম ছিল ৫৩.৯ লাখ টাকা।' },
  { id:'mg-s9-phev', brand:'MG', name:'S9 PHEV', type:'PHEV', body:'SUV', price:6490000, range:0, battery:0, power:0,
    desc:'MG-র প্লাগ-ইন হাইব্রিড SUV। পরিচিতিমূলক অফারে প্রথম ১০০ ইউনিটের দাম ছিল ৬৩.৯ লাখ টাকা।' },
  { id:'mg-zs-ev', brand:'MG', name:'ZS EV', type:'EV', body:'SUV', price:4000000, range:0, battery:0, power:0,
    desc:'কমপ্যাক্ট ইলেকট্রিক SUV। শোরুমভেদে দাম আনুমানিক ৪০–৪৫ লাখ টাকা (সূত্র: সংবাদমাধ্যম)।' },
  { id:'omoda-9-phev', brand:'Omoda', name:'9 PHEV', type:'PHEV', body:'SUV', price:6900000, range:0, battery:0, power:440,
    desc:'পারফরম্যান্স প্লাগ-ইন হাইব্রিড SUV — ৪৪০ kW (৫৯০ bhp) ও ৯১৫ Nm টর্ক, ০–১০০ কিমি/ঘণ্টা ৪.৯ সেকেন্ডে। ৮ বছর/১,৬০,০০০ কিমি ওয়ারেন্টি (শর্ত প্রযোজ্য)।' }
];

// Addresses come from press releases. lat/lng are APPROXIMATE (area level) until the dealer confirms with "Use my location".
// `q` = Google Maps search text used for Direction while verified is false.
var SHOWROOMS = [
  { brand:'BYD', name:'BYD Flagship Showroom (CG Runner)', area:'Tejgaon', division:'Dhaka', phone:'+8801313056433',
    address:'340 Haque Centre, Shaheed Tajuddin Ahmed Sarani, Tejgaon, Dhaka-1208', lat:23.7640, lng:90.3935, verified:false, q:'BYD Flagship Showroom Haque Centre Tejgaon Dhaka' },
  { brand:'BYD', name:'BYD Exclusive Showroom, Aristo Tower', area:'Tejgaon', division:'Dhaka', phone:'',
    address:'Aristo Tower, Tejgaon, Dhaka', lat:23.7625, lng:90.3990, verified:false, q:'BYD Showroom Aristo Tower Tejgaon Dhaka' },
  { brand:'BYD', name:'BYD Uttara (Noor Autos)', area:'Uttara', division:'Dhaka', phone:'',
    address:'House #8, Road #9C, Sector #15, Uttara, Dhaka-1230', lat:23.8745, lng:90.4010, verified:false, q:'BYD Showroom Noor Autos Sector 15 Uttara Dhaka' },
  { brand:'BYD', name:'BYD Madani Avenue (Otto Fix)', area:'Vatara', division:'Dhaka', phone:'',
    address:'Madani Avenue (100 Feet), Vatara, Dhaka', lat:23.7985, lng:90.4260, verified:false, q:'BYD Showroom Madani Avenue Vatara Dhaka' },
  { brand:'BYD', name:'BYD Paltan (Merchant Autos)', area:'Paltan', division:'Dhaka', phone:'',
    address:'Paltan, Dhaka', lat:23.7345, lng:90.4130, verified:false, q:'BYD Showroom Merchant Autos Paltan Dhaka' },
  { brand:'Deepal', name:'Deepal Bangladesh Showroom (DHS Autos)', area:'Tejgaon', division:'Dhaka', phone:'',
    address:'Rangs Babylonia, 2nd Floor, 246 Bir Uttam Mir Shawkat Sarak, Tejgaon I/A, Dhaka-1208', lat:23.7660, lng:90.4000, verified:false, q:'Deepal Bangladesh Showroom Rangs Babylonia Tejgaon Dhaka' },
  { brand:'MG', name:'MG Flagship Showroom', area:'Tejgaon', division:'Dhaka', phone:'',
    address:'Bir Uttam Mir Shawkat Sarak, Tejgaon, Dhaka', lat:23.7648, lng:90.3975, verified:false, q:'MG Motor Showroom Bir Uttam Mir Shawkat Sarak Dhaka' }
];

var BRAND_LOGOS = {};
