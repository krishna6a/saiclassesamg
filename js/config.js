/* ══════ MODULE 1 · CONFIG – edit institute content here only ══════ */
const CONFIG={
 name:"Sai Classes Amgaon",
 phone:"+91 9356796717",          // e.g. "+91 XXXXX XXXXX"
 whatsapp:"919356796717",       // digits with country code, e.g. "91XXXXXXXXXX"
 email:"saiclassesamg@gmail.com",address:"Sai Classes, Behind Khandelwal Jwellers Vasant Nagar Amgaon.",hours:"",mapEmbedUrl:"https://www.google.com/maps?q=Sai%20Classes%2C%20Behind%20Khandelwal%20Jwellers%2C%20Vasant%20Nagar%2C%20Amgaon&output=embed",mapUrl:"https://www.google.com/maps/search/?api=1&query=Sai%20Classes%2C%20Behind%20Khandelwal%20Jwellers%2C%20Vasant%20Nagar%2C%20Amgaon",
 social:[{name:"Instagram",url:"https://www.instagram.com/saiclassesamg?knvt=MTVuNGlhZnA2d2pxaA=="},{name:"Facebook",url:"https://www.facebook.com/share/1EatDCeCQ3/"}],         // [{name:"Instagram",url:"https://…"}]
 courses:[
  {"name": "11th + 12th Science", "cls": "State Board - 11th + 12th", "subjects": "Mathematics, Physics", "desc": "Complete Board preparation with important questions, practice papers and CET guidance."},
  {"name": "8th State Board", "cls": "State Board - 8th", "subjects": "Mathematics, Science", "desc": "Easy concept learning with regular practice and strong base for 9th & 10th."},
  {"name": "9th State Board", "cls": "State Board - 9th", "subjects": "Mathematics, Science", "desc": "Board focused preparation with daily practice, tests and doubt clearing sessions."},
  {"name": "10th State Board", "cls": "State Board - 10th", "subjects": "Mathematics, Science", "desc": "10th Board exam special batch with paper pattern, mock tests and scoring tricks."},
  {"name": "8th CBSE", "cls": "CBSE - 8th", "subjects": "Mathematics, Science", "desc": "NCERT based learning with concept clarity and Olympiad foundation."},
  {"name": "9th CBSE", "cls": "CBSE - 9th", "subjects": "Mathematics, Science", "desc": "Complete NCERT + Board preparation with regular tests and personal attention."},
  {"name": "10th CBSE", "cls": "CBSE - 10th", "subjects": "Mathematics, Science", "desc": "10th Board special batch with sample papers, mock tests and time management."},
  {"name": "5th CBSE - All Subjects", "cls": "CBSE - 5th", "subjects": "All Subjects", "desc": "All subjects with school homework support and strong basics in fun learning way."},
  {"name": "6th CBSE - All Subjects", "cls": "CBSE - 6th", "subjects": "All Subjects", "desc": "All subjects covered with concept clarity, daily practice and Navodaya base."},
  {"name": "7th CBSE - All Subjects", "cls": "CBSE - 7th", "subjects": "All Subjects", "desc": "All subjects with strong foundation for 8th, scholarship and competitive exams."},
  {"name": "Navodaya Entrance Examination", "cls": "Entrance Exam", "subjects": "Maths, Mental Ability, Language", "desc": "Complete JNVST preparation with mock tests, practice papers and expert guidance."},
  {"name": "Scholarship Examination - Class 4", "cls": "Scholarship Exam - Class 4", "subjects": "Maths, English, Marathi, Intelligence Test", "desc": "Special batch for Class 4 Scholarship with previous papers and regular tests."},
  {"name": "Scholarship Examination - Class 7", "cls": "Scholarship Exam - Class 7", "subjects": "Maths, English, Marathi, Intelligence Test", "desc": "Special batch for Class 7 Scholarship with smart tricks and mock tests."},
  {"name": "MHT-CET Crash Course", "cls": "Crash Course", "subjects": "Physics, Chemistry, Maths", "desc": "Fast-track MHT-CET preparation with important questions, mock tests and time management tricks."}
 ],
 faculty:[   // {name,subject,qualification,experience,bio?,photo?}
  {"name": "Varun Agrawal", "subject": "Physics & Mathematics", "qualification": "M.Sc. (Physics), B.Ed.", "experience": "27 Years", "photo": "assets/images/Varun Agrawal.jpg"},
  {"name": "Rajesh Katre", "subject": "Biology", "qualification": "M.Sc. (Botany), B.Ed.", "experience": "14 Years",  "photo": "assets/images/Rajesh Katre.jpg"},
  {"name": "Sanjay Roy", "subject": "Chemistry", "qualification": "M.Sc., B.Ed., SET, Ph.D. (App.)", "experience": "14 Years", "photo": "assets/images/Sanjay Roy.jpg"},
  {"name": "Sneha Sevakram Patle", "subject": "English", "qualification": "B.Sc. Agriculture (Hons.), MBA (Finance & Business Analytics)", "experience": "4 Years", "photo": "assets/images/Sneha Sevakram Patle.jpg"},
  {"name": "Sudhanshu Arun Ther", "subject": "Mathematics", "qualification": "M.Sc. (Physics)", "experience": "1 Year", "photo": "assets/images/Sudhanshu Arun Ther.jpg"},
  {"name": "Damini Harishkumar Patle", "subject": "Science", "qualification": "M.Sc. (Botany)", "experience": "2 Years", "photo": "assets/images/Damini Harishkumar Patle.jpg"},
  {"name": "Shital Noharsingh Maskare", "subject": "Mathematics", "qualification": "M.Sc. (Mathematics), B.Ed.", "experience": "4 Years", "photo": "assets/images/Shital Noharsingh Maskare.jpg"},
  {"name": "Poornima Dahare", "subject": "Mathematics", "qualification": "B.Sc. (Mathematics), M.Sc. (Mathematics), B.Ed. (Mathematics)", "experience": "3 Years", "photo": "assets/images/Poornima Dahare.jpg"},
  {"name": "Arshi Ahemad Sheikh", "subject": "Social Studies & Science", "qualification": "B.Sc. Graduate", "experience": "2 Years", "photo": "assets/images/Arshi Ahemad Sheikh.jpg"},
  {"name": "Sudhir Upadhyay", "subject": "Mathematics", "qualification": "M.Sc. (Physics), B.Ed.", "experience": "8 Years", "photo": "assets/images/Sudhir Upadhyay.jpg"},
  {"name": "Saurav Mahendra Rahulkar", "subject": "Science", "qualification": "B.Sc. (Physics, Chemistry & Mathematics)", "experience": "3 Years", "photo": "assets/images/Saurav Mahendra Rahulkar.jpg"}
 ],
 resultSections:[
  {"title":"Proud members of 100 marks club","students":[
   {"name":"Roshni Agrawal","photo":"assets/images/RoshniAgrawal.jpg","details":{"Batch":"HSC 2018","Mathematics":"100/100"}},
   {"name":"Diksha Agrawal","photo":"assets/images/DikshaAgrawal.jpg","details":{"Batch":"HSC 2018","Mathematics":"100/100"}},
   {"name":"Pratima Dongarwar","photo":"assets/images/PratimaDongarwar.jpg","details":{"Batch":"HSC 2026","Mathematics":"100/100"}},
   {"name":"Krishna Agrawal","photo":"assets/images/KrishnaAgrawal.jpg","details":{"Batch":"CBSE 10th 2019","Mathematics":"100/100"}},
   {"name":"Anur Mohare","photo":"assets/images/AnurMohare.jpg","details":{"Batch":"CBSE 10th 2019","Mathematics":"100/100"}},
   {"name":"Vatsal Gupta","photo":"assets/images/VatsalGupta.jpg","details":{"Batch":"CBSE 10th 2022","Mathematics":"100/100"}},
   {"name":"Kartik Asati","photo":"assets/images/KartikAsati.jpg","details":{"Batch":"CBSE 10th 2022","Mathematics":"100/100"}}
  ]},
  {"title":"MHT-CET batch champions","students":[]},
  {"title":"Class 4th scholarship star - selected with flying colours","students":[]},
  {"title":"CBSE 10th 2026 result","students":[]},
  {"title":"HSC 2026 result","students":[]}
 ],
 testimonials:[
  {"name": "Samagra", "course": "JEE Advanced Foundation", "date": "2026-08-14", "review": "The faculty explains complex Physics concepts from the ground up. Regular mock tests really helped improve my speed and accuracy.", "photo": ""},
  {"name": "Deepesh", "course": "NEET UG Target Batch", "date": "2026-09-02", "review": "Great study material and doubt-clearing sessions. The Biology notes are concise and cover every detail needed for the exam.", "photo": ""},
  {"name": "Krishna Agrawal", "course": "10th CBSE", "date": "2019-05-06", "review": "My experience at Sai Coaching Classes has been extremely positive. I would highly recommend this coaching center to anyone looking to excel in their exams. The dedication and expertise of the faculty, combined with the supportive environment, make it an ideal place for students.", "photo": ""},
  {"name": "Ashpreet", "course": "CAT Comprehensive", "date": "2026-10-05", "review": "Quantitative Aptitude shortcuts taught here saved me a lot of time during mocks. Very supportive teachers and a competitive peer group.", "photo": ""},
  {"name": "Yash", "course": "GATE Computer Science", "date": "2026-11-11", "review": "Excellent coverage of core subjects like Algorithms and OS. The online test series interface is very close to the actual exam pattern.", "photo": ""}
 ],   // approved only: {name,course,date:"YYYY-MM-DD",review,photo?}
 showSample:false,   // TRUE = preview layout with the sample entries below. Set to false before launch.
 sampleTestimonials:[   // SAMPLE DATA ONLY – not genuine; delete once real testimonials are added
  {"name": "Samagra", "course": "JEE Advanced Foundation", "date": "2026-08-14", "review": "The faculty explains complex Physics concepts from the ground up. Regular mock tests really helped improve my speed and accuracy.", "photo": ""},
  {"name": "Deepesh", "course": "NEET UG Target Batch", "date": "2026-09-02", "review": "Great study material and doubt-clearing sessions. The Biology notes are concise and cover every detail needed for the exam.", "photo": ""},
  {"name": "Krishna Agrawal", "course": "10th CBSE", "date": "2019-05-06", "review": "My experience at Sai Coaching Classes has been extremely positive. I would highly recommend this coaching center to anyone looking to excel in their exams. The dedication and expertise of the faculty, combined with the supportive environment, make it an ideal place for students.", "photo": ""},
  {"name": "Ashpreet", "course": "CAT Comprehensive", "date": "2026-10-05", "review": "Quantitative Aptitude shortcuts taught here saved me a lot of time during mocks. Very supportive teachers and a competitive peer group.", "photo": ""},
  {"name": "Yash", "course": "GATE Computer Science", "date": "2026-11-11", "review": "Excellent coverage of core subjects like Algorithms and OS. The online test series interface is very close to the actual exam pattern.", "photo": ""}
 ],
 gallery:[]         // {src,alt}
};
const NAV=[["home","Home"],["about","About"],["courses","Courses"],["faculty","Faculty"],["results","Results"],["gallery","Gallery"],["contact","Contact"]];
const WHY=[["Experienced Faculty","Dedicated teachers who guide every student."],["Personal Attention","Individual focus on each learner’s needs."],["Concept-Based Learning","Understanding ideas, not just memorising."],["Regular Tests","Frequent assessments to track progress."],["Student-Focused Teaching","Methods built around how students learn."],["Supportive Environment","A disciplined, encouraging classroom."]];
