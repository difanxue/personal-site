---
title: Learning AI and Robotics While Working Full-Time
date: 2026-12-19
tags: [AI, Robotics, Learning]
summary: A two-week robotics trial and a comparison of online courses, graduate certificates, and part-time degrees.
---

Coming from Java backend development, I wanted to know what it would take to go from writing software to making a robot do something useful. I started with three questions. Can I try it from home? What should I learn before paying for a course? Which programs would let me keep working while I study?

## Start with a robot task

My first choice for a free trial is MIT’s **Robotic Manipulation**, using the notes from its Fall 2026 course. The pick-and-place example gives the math a purpose. A robot arm has to reach an object, grasp it, and move it somewhere else. The full course also covers perception, planning, control, imitation learning, and reinforcement learning. I’d start with the public example and use Python and NumPy for the exercises below. [MIT course](https://manipulation.csail.mit.edu/Fall2026/) · [Basic Pick and Place](https://manipulation.mit.edu/pick.html)

| When | What to try | How to check it |
| --- | --- | --- |
| Week 1 | Watch the MIT pick-and-place example. Review rotation matrices and use NumPy to express a target point in the robot arm’s coordinate frame. | Transform a point into the robot’s frame and back. Check that the result matches the original point within a small tolerance. |
| Week 2 | Read Hugging Face’s introduction to robot learning and open a PushT demonstration. Follow the observations and actions through one episode. | Explain what a model would see and what it would be asked to predict. |

Both weeks can be done with public materials and no robot hardware. The Hugging Face course is still being released, and its full imitation learning unit was listed as forthcoming when I checked. [Hugging Face Robotics Course](https://huggingface.co/learn/robotics-course/unit0/1) · [PushT dataset](https://huggingface.co/datasets/lerobot/pusht)

**Northwestern’s Modern Robotics** is my reference for the underlying math. The 2017 textbook and six-course Coursera series cover motion, kinematics, dynamics, planning, and control. Course 1, *Foundations of Robot Motion*, covers degrees of freedom, configuration space, and rigid-body motion. I’d use the university’s public Chapter 2 and 3 videos and exercises. Coursera’s free preview generally covers the first module where offered. [Course 1](https://www.coursera.org/learn/modernrobotics-course1) · [Open video lessons](https://modernrobotics.northwestern.edu/nu-gm-book-resource/) · [Practice exercises](https://hades.mech.northwestern.edu/images/0/00/ME449-practice.pdf) · [Coursera preview policy](https://www.coursera.support/s/article/learner-000002293?language=en_US)

## Try a single university course

**Stanford Online** offers an AI Graduate Certificate through four graduate courses taken within three academic years, with at least a B in each. A single class is a way to test the workload first. I’d pick **CS221** for AI foundations and route planning. **CS237A** is the more direct option for mobile robots, localization, and navigation. **CS223A** focuses on robotic arms and control. The courses appear in the certificate catalog, with enrollment varying by quarter. For CS221, I’d start with the public Foundations assignment to see how comfortable I am with Python, NumPy, and gradients. Typical three- and four-unit courses cost $4,866 and $6,488 respectively at 2026–27 rates, plus a $250 first-course document fee. [Certificate and course list](https://online.stanford.edu/programs/artificial-intelligence-graduate-certificate) · [Graduate tuition](https://online.stanford.edu/graduate-courses-certificates/tuition-fees) · [CS221 Foundations exercise](https://stanford-cs221.github.io/autumn2026/assignments/hw1_foundations/index.html)

**UC Berkeley** has several ways to try the material from home. **CS 188** has a public Pacman search project for practicing path planning in Python. **EECS C106A/C206A** offers public readings and course resources on manipulation, kinematics, control, and vision. For lecture recordings, **CS 287** has an archived motion-planning lecture, and **CS 185/285** has more recent deep reinforcement learning recordings. [CS 188 project](https://inst.eecs.berkeley.edu/~cs188/sp26/projects/proj1/) · [C106A study materials](https://pages.github.berkeley.edu/EECS-106/106a-sp26-site/) · [CS 287 recordings](https://people.eecs.berkeley.edu/~pabbeel/cs287-fa19/#syllabus) · [CS 185/285 recordings](https://rail.eecs.berkeley.edu/deeprlcourse/)

For Berkeley credit, **Concurrent Enrollment** is a way to apply as a visiting student, subject to course eligibility, space, and department approval. The Spring 2027 C106A/C206A section has campus labs and restricts enrollment to specified Berkeley majors and internal programs. If a future four-unit section opens to visiting students, the published standard rate would put it at about **$4,014** before any section-specific fees. That includes $3,540 in tuition, $374 for registration, and a $100 nonrefundable application fee. [C106A enrollment notes](https://www2.eecs.berkeley.edu/Courses/EECSC106A/) · [Concurrent Enrollment and fees](https://extension.berkeley.edu/static/studentservices/concurrent/)

## Compare degrees for longer-term study

### Purdue University · Online M.S. in Robotics, Autonomy, or Internet of Things

Purdue’s engineering faculty teach three online 30-credit programs. **Robotics** is the closest fit for modeling, designing, and controlling robots. **Autonomy** focuses on the analysis and control of autonomous and interconnected systems. **Internet of Things** emphasizes embedded systems, sensing, chip design, and communications. The admissions overview lists a minimum 3.0 GPA, a preference for relevant STEM degrees, two semesters of calculus, and a semester of linear algebra or differential equations. [Autonomous Technologies overview](https://www.purdue.edu/online/landing-page/online-masters-degrees-in-autonomous-technologies/) · [Autonomy](https://www.purdue.edu/online/program/master-of-science-in-autonomy/) · [Internet of Things](https://www.purdue.edu/online/program/master-of-science-in-internet-of-things/)

The Robotics program lists **24 months** and tuition of **$1,459 per credit** for non-Indiana residents or **$1,139 per credit** for eligible Indiana residents or VA education benefit students. That comes to **$43,770** or **$34,170**, respectively, in tuition at the published rate. The program page has a contact form for confirming whether a lighter course load fits the program’s schedule. [Purdue Robotics program and tuition](https://www.purdue.edu/online/program/master-of-science-in-robotics/)

I also recorded these figures from Purdue’s overview. They describe the labor-market data shown on that page. Purdue identifies the U.S. Bureau of Labor Statistics as the source for the growth projections. The time window and scope should be verified with Purdue before comparing the figures. [Purdue labor-market figures](https://www.purdue.edu/online/landing-page/online-masters-degrees-in-autonomous-technologies/)

| Area | Unique postings | Projected growth | Median advertised salary |
| --- | ---: | ---: | ---: |
| Autonomy | 30,800 | 4.6% | $142,000 |
| Internet of Things | 2,500 | 16% | $148,000 |
| Robotics | 31,000 | 5.6% | $142,000 |

### UC Berkeley · Master of Advanced Study in Engineering

Berkeley’s **MAS-E** is a fully online engineering master’s with self-paced coursework within each academic term. The **AI/ML, Robotics, and Controls** concentration comprises eight units of concentration courses, 14 units of electives, and a two-unit capstone. Admissions lists a recognized bachelor’s degree or equivalent and a 3.0 minimum GPA. The preparatory subjects include multivariable calculus, linear algebra, differential equations, mechanics, electromagnetism or circuits, programming or data science, and general chemistry. Berkeley says applicants can demonstrate preparation through coursework or experience, and work experience is optional. The application page listed **February 8, 2027** for summer entry and **June 7, 2027** for fall entry. [Program](https://mas-e.engineering.berkeley.edu/) · [Robotics and Controls courses](https://mas-e.engineering.berkeley.edu/courses/?_themes=robotics-and-controls) · [Admissions and deadlines](https://mas-e.engineering.berkeley.edu/apply/)

### Stanford University · CS Master’s Honors Cooperative Program

The **HCP** is Stanford’s part-time CS master’s route for working professionals. Stanford lists the AI specialization as possible to complete online. Availability of individual robotics courses varies. The program lists three to seven units each autumn, winter, and spring quarter, optional summer enrollment, and up to five years to finish. It also lists U.S. residency requirements and an H-1B requirement for international students. Applicants use the CS master’s admissions process. A bachelor’s degree or equivalent is required, and Stanford considers quantitative and analytical preparation across undergraduate majors. [HCP](https://www.cs.stanford.edu/masters-honors-cooperative-program) · [Admissions](https://www.cs.stanford.edu/admissions/masters-admissions) · [Online CS223A](https://online.stanford.edu/courses/cs223a-introduction-robotics) · [Open CS223A lectures](https://see.stanford.edu/Course/CS223A) · [MS Distinction in Research](https://www.cs.stanford.edu/master-of-science-distinction-in-research)

### Georgia Tech · Online Master of Science in Computer Science

**OMSCS** has a **Computational Perception and Robotics** specialization, with **CS 7638 Robotics: AI Techniques** among its electives. Georgia Tech lists asynchronous required activities, an option to take one course per term, and a six-year window to finish. Applicants need a bachelor’s degree or equivalent. The program prefers a related degree and a GPA of 3.0 or higher, with other backgrounds considered case by case. This is the degree I’d compare first if I wanted to build on my software background and work on perception or planning. [OMSCS](https://omscs.gatech.edu/) · [Specialization](https://omscs.gatech.edu/specialization-computational-perception-and-robotics) · [CS 7638](https://omscs.gatech.edu/cs-7638-robotics-ai-techniques) · [Admissions](https://omscs.gatech.edu/admission-criteria) · [FAQ](https://omscs.gatech.edu/prospective-student-faqs)

### Tufts University · Human-Robot Interaction PhD

Tufts offers a joint doctorate for research on how people and robots interact. Its full-time and daytime part-time options meet on campus in Medford/Somerville. The application materials include a CV, a statement, transcripts, and three recommendation letters. [Tufts program and application](https://asegrad.tufts.edu/program/human-robot-interaction-doctorate)

_Program details and listed prices are a December 19, 2026 snapshot. Check the linked school pages for current fees, application dates, and course delivery._
