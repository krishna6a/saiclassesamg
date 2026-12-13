/* ══════ MODULE 1 · CONFIG – edit institute content here only ══════ */
const CONFIG={
 name:"Sai Classes Amgaon",
 phone:"",          // e.g. "+91 XXXXX XXXXX"
 whatsapp:"",       // digits with country code, e.g. "91XXXXXXXXXX"
 email:"",address:"",hours:"",mapEmbedUrl:"",
 social:[],         // [{name:"Instagram",url:"https://…"}]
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
  {"name": "Sanjay Roy", "subject": "Chemistry", "qualification": "M.Sc., B.Ed., SET, Ph.D. (App.)", "experience": "14 Years"},
  {"name": "Sneha Sevakram Patle", "subject": "English", "qualification": "B.Sc. Agriculture (Hons.), MBA (Finance & Business Analytics)", "experience": "4 Years"},
  {"name": "Sudhanshu Arun Ther", "subject": "Mathematics", "qualification": "M.Sc. (Physics)", "experience": "1 Year"},
  {"name": "Damini Harishkumar Patle", "subject": "Science", "qualification": "M.Sc. (Botany)", "experience": "2 Years"},
  {"name": "Shital Noharsingh Maskare", "subject": "Mathematics", "qualification": "M.Sc. (Mathematics), B.Ed.", "experience": "4 Years"},
  {"name": "Poornima Dahare", "subject": "Mathematics", "qualification": "B.Sc. (Mathematics), M.Sc. (Mathematics), B.Ed. (Mathematics)", "experience": "3 Years"},
  {"name": "Arshi Ahemad Sheikh", "subject": "Social Studies & Science", "qualification": "B.Sc. Graduate", "experience": "2 Years"},
  {"name": "Sudhir Upadhyay", "subject": "Mathematics", "qualification": "M.Sc. (Physics), B.Ed.", "experience": "8 Years"},
  {"name": "Saurav Mahendra Rahulkar", "subject": "Science", "qualification": "B.Sc. (Physics, Chemistry & Mathematics)", "experience": "3 Years"},
  {"name": "Rajesh Katre", "subject": "Biology", "qualification": "M.Sc. (Botany), B.Ed.", "experience": "14 Years"},
  {"name": "Varun Agrawal", "subject": "Physics & Mathematics", "qualification": "M.Sc. (Physics), B.Ed.", "experience": "27 Years"}
 ],
 results:[],        // {title,detail} – verified only
 testimonials:[],   // approved only: {name,course,date:"YYYY-MM-DD",review,photo?}
 showSample:true,   // TRUE = preview layout with the sample entries below. Set to false before launch.
 sampleTestimonials:[   // SAMPLE DATA ONLY – not genuine; delete once real testimonials are added
  {"name": "Prachi Bopche", "course": "12th Board", "date": "2025-08-14", "review": "Sai classes is the best class for education. In this class teacher teaches very best. Teacher cleared students all doubts and provide notes and various question papers. They take test also. Really Sai class is best.", "photo": ""},
  {"name": "Khushbu Nagpure", "course": "10th CBSE", "date": "2026-09-02", "review": "My experience was very nice ! I liked the environment there and teachers who not only teach us but also guided us and share their knowledge and experience with us ! Overall it was nice experience!!!!", "photo": ""},
  {"name": "Krishna Agrawal", "course": "10th CBSE", "date": "2019-05-06", "review": "My experience at Sai Coaching Classes has been extremely positive. I would highly recommend this coaching center to anyone looking to excel in their exams. The dedication and expertise of the faculty, combined with the supportive environment, make it an ideal place for students.", "photo": ""},
  {"name": "Soham Matale", "course": "12th Board", "date": "2024-10-05", "review": "Classes on regular basis Syllabus completion on time, Regular minor and major test after chapter completion Overall, my experience of coaching classes has been a positive one. It has only helped me in my academics. Best for MH cet and boards preparation.", "photo": ""},
  {"name": "Saksham Mendhe", "course": "12th Board", "date": "2026-11-11", "review": "SAI Classes results and student performances look very impressive. The teachers guidance, regular practice, and supportive environment help students achieve good marks. Especially for Maths and Physics, the coaching appears to be very effective. It can be a motivating institute for students who are willing to work hard.", "photo": ""},
  {"name": "Meet Asati", "course": "10th CBSE", "date": "2024-12-10", "review": "Teaching is very good. Sir always focus on students study. Guide how to study effectively.", "photo": ""}
 ],
 gallery:[]         // {src,alt}
};
const NAV=[["home","Home"],["about","About"],["courses","Courses"],["faculty","Faculty"],["results","Results"],["gallery","Gallery"],["contact","Contact"]];
const WHY=[["Experienced Faculty","Dedicated teachers who guide every student."],["Personal Attention","Individual focus on each learner’s needs."],["Concept-Based Learning","Understanding ideas, not just memorising."],["Regular Tests","Frequent assessments to track progress."],["Student-Focused Teaching","Methods built around how students learn."],["Supportive Environment","A disciplined, encouraging classroom."]];
