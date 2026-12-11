/**
 * Course content. Shared by the web page and the Apps Script server, so the server can
 * check every answer against the same questions the learner saw.
 *
 * Every module and the capstone are built; Modules 1 to 3 are converted from the archived Claude edition deck (tools/build_job_coach_claude_edition.mjs, output in archive/bento/).
 *
 * Screen blocks: p, list, table, cards, callout, scenario, plus:
 *   outcomes  the module's outcomes list (module.outcomes)
 *   coach     a coaching-voice callout: kind 'tip' (Coach's tip), 'trap' (Common trap), or 'say' (Try saying this)
 *   figure    an illustration from ART (built from resources/illustrations/art.mjs)
 *   twoStudents  "Same skill, two students": how one skill looks for Maya and for Luis (one per module)
 *   predict   an unscored "What would you do?" pick with a short response to each option;
 *             the blocks after it appear once the learner picks
 * Screen activities:
 *   choice      one or more multiple-choice questions with an explanation after each answer
 *   checkpoint  the same as choice, shown as the module checkpoint (completion only)
 *   write       a written response, then a model answer to compare
 *   action      a job-site action the coach records after a site visit (not required to finish)
 *   questions   "What questions do you still have?": a question or "no questions" (required); supervisors see them
 * Every question id must stay the same once coaches have answered it; records point to it.
 *
 * The recurring cast (see Course-Cast-and-Voice-for-Review.md): students Maya (grocery) and Luis
 * (light custodial), coaches Dana (experienced) and Ben (new), Carla (Maya's lead), Mr. Okafor
 * (Luis's building lead), and Rosa (Maya's coworker after she rotates to a food service café).
 */

const CAST = [
  { id: 'maya', name: 'Maya', role: 'Student, 19 · Grocery store', about: 'Stocks shelves and helps customers, then rotates to a café. Uses a checklist app on her phone. Working on asking her lead for help directly.' },
  { id: 'luis', name: 'Luis', role: 'Student, 20 · Light custodial', about: 'Resets rooms and restocks supplies. Uses a speech app, a picture sequence, and headphones. Working on starting tasks on his own.' },
  { id: 'dana', name: 'Dana', role: 'Experienced job coach', about: 'Has coached for years. Dana’s advice appears in the Coach’s tips throughout the course.' },
  { id: 'ben', name: 'Ben', role: 'New job coach', about: 'In his first semester. Ben makes the mistakes new coaches make, so you can think them through with him.' },
];

const COURSE = {
  title: 'Job Coach Training',
  subtitle: 'Independence in Practice',
  // Saved with every record so old answers can be matched to the wording they answered.
  version: '2026-12-09.1',
  // The course overview on the home page. Mirrors the "Course goals" screen in the deck.
  goals: [
    'Protect the student’s role as the worker and decision maker',
    'Teach students to work to the Workplace Standard: completion, quality, pace, independence, and the soft skills every employer expects',
    'Choose and test workplace supports and accommodations with the student, not for the student',
    'Build and use a task analysis, and choose a chaining strategy',
    'Use the prompt hierarchy, wait time, error correction, and fading so natural cues take over',
    'Support direct communication with supervisors and coworkers',
    'Record useful observations and use them to make decisions',
    'Respond to risk with sound judgment while respecting dignity of risk',
  ],
  bigGoal: 'A student doing a real job to the Workplace Standard, as independently as possible, with you needed less and less.',
  modules: [
    {
      id: 'm1',
      label: 'Module 1',
      title: 'Role, boundaries, and shared responsibility',
      time: '20 to 25 minutes',
      question: 'Who should act first: the student, the workplace, or me?',
      art: 'roleCircle',
      learn: 'Protect the student’s role as the worker and decide who should act first',
      // Shown on the goals screen and again on the module-complete screen.
      outcomes: [
        'Explain why job coaching exists and what success looks like.',
        'Describe the Workplace Standard every student works toward.',
        'Distinguish the responsibilities of the student, job coach, workplace supervisor, coworkers, and work experience coordinator.',
        'Decide when to teach, when to wait, when to consult, and when to step back.',
        'Protect student voice, privacy, and direct relationships at work.',
      ],
      screens: [
        {
          id: 'm1-goals',
          kind: 'Learn',
          title: 'What you will be able to do',
          lead: 'Protect the student’s role as the worker while giving enough support for learning and access. By the end of this module you will be able to:',
          blocks: [
            { type: 'outcomes' },
            { type: 'callout', tone: 'coral', html: '<strong>Why it matters:</strong> if every question goes through the coach, the student’s job depends on the coach.' },
          ],
        },
        {
          id: 'm1-purpose',
          kind: 'Learn',
          title: 'Why job coaching exists',
          lead: 'Every decision in this course comes back to this purpose.',
          blocks: [
            { type: 'p', html: 'Job coaching exists so a student can do a real job, with real coworkers, to the Workplace Standard, as independently as possible. You teach the job, help the workplace see the student as an employee, and build supports the student can use without you.' },
            { type: 'figure', art: 'fadeStrip' },
            { type: 'callout', tone: 'dark', html: 'Success means you are needed less and less.' },
          ],
        },
        {
          id: 'm1-standard',
          kind: 'Learn',
          title: 'The Workplace Standard',
          lead: 'This is the target for every student and every task in this course.',
          blocks: [
            { type: 'callout', tone: 'dark', html: 'The Workplace Standard is what the employer expects of any worker in the job. Students learn to work to it, with supports when they need them.' },
            { type: 'cards', items: [
              { title: 'Doing the task', tone: 'yellow', items: ['<strong>Completion:</strong> every step is done', '<strong>Quality:</strong> done right and safely, the way the workplace requires', '<strong>Pace:</strong> done in the time the workplace expects', '<strong>Independence:</strong> gathers materials, starts, and checks the work without the job coach'] },
              { title: 'Being a good worker', tone: 'gray', items: ['Attendance and punctuality', 'Attitude, effort, and behavior', 'Appearance, hygiene, and uniform', 'Accepting constructive feedback', 'Self-advocacy and asking for help', 'Social communication with coworkers and customers'] },
            ] },
            { type: 'coach', kind: 'tip', html: 'You evaluate students against the Workplace Standard using the program’s work evaluation form. Ask your work experience coordinator to walk you through it.' },
          ],
        },
        {
          id: 'm1-student-works',
          kind: 'Learn',
          title: 'The student does the work',
          lead: 'This is the rule. There are only two exceptions, and both are ways of teaching: modeling and parallel working.',
          blocks: [
            { type: 'callout', tone: 'dark', html: 'The student does the work. The coach does not do it for them.' },
            { type: 'cards', items: [
              { title: 'Exception 1: Modeling, showing how', tone: 'yellow', items: ['You do one step while the student watches. Then you hand it right back, and the student does the next one.<br><br><strong>Example:</strong> Ben wipes one table while Luis watches. Luis wipes the rest.'] },
              { title: 'Exception 2: Parallel working', tone: 'gray', items: ['You do the same task next to the student so they can follow along. Use it only for students it helps, on purpose, with a plan to fade it.<br><br><strong>Example:</strong> Dana faces one shelf beside Maya, then moves farther away each week.<br><br><strong>Pace example:</strong> Ben wipes tables next to Luis at the speed the workplace expects, so Luis can match it. As Luis keeps up, Ben steps away.'] },
            ] },
            { type: 'coach', kind: 'trap', html: 'Luis is behind before lunch, so Ben starts wiping tables to catch up. That is not modeling. Luis loses the practice, and the supervisor sees Ben doing Luis’s job.' },
          ],
        },
        {
          id: 'm1-role-map',
          kind: 'Learn',
          title: 'Role map: one main responsibility for each person',
          lead: 'Use this map whenever you are unsure who should act.',
          blocks: [
            { type: 'table', head: ['Person', 'Main responsibility', 'How the coach supports it'], rows: [
              ['<strong>Student</strong>', 'The worker and primary decision maker. Does the work and communicates with the workplace.', 'Teaches skills, supports access, and steps back as skills grow'],
              ['<strong>Supervisor</strong>', 'Sets expectations, assigns work, and sets the Workplace Standard. May give informal feedback.', 'Clarifies the standard and routes work questions to the student'],
              ['<strong>Coworkers</strong>', 'Provide ordinary workplace cues, help, and social connection', 'Encourages natural support that would exist for any employee'],
              ['<strong>Job coach</strong>', 'Teaches from the task analysis (and may build it), gives performance feedback, evaluates progress toward the Workplace Standard, and fades support', 'Plans for the day the coach is no longer needed'],
              ['<strong>Work experience coordinator</strong>', 'Plans placements and the task analysis, coordinates schedules and transportation, and decides on independence with the team', 'Checks in often and asks for help at any time'],
            ] },
            { type: 'coach', kind: 'tip', html: 'Performance feedback and evaluation are your job, so the work site is not burdened. When something isn’t up to standard in the moment, a supervisor can still talk to the student directly, and you can be part of that conversation.' },
          ],
        },
        {
          id: 'm1-three-actions',
          kind: 'Learn',
          title: 'Three kinds of coach action',
          lead: 'The same action can help or over-support depending on what the student can already do.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Helpful support', tone: 'yellow', items: ['Teach the one missing step', 'Model a step, then hand it back', 'Point to the checklist after waiting', 'Rehearse a question before the student asks the supervisor'] },
              { title: 'Over-support', tone: 'gray', items: ['Do the task for the student', 'Finish work because it is faster', 'Answer for the student', 'Stay beside the student all shift after skills are established'] },
              { title: 'Consult first', tone: 'coral', items: ['Schedule or transportation changes', 'Unclear safety procedures', 'Requests for private information'] },
            ] },
          ],
        },
        {
          id: 'm1-decision',
          kind: 'Learn',
          title: 'Teach, wait, consult, or step back',
          lead: 'Ask what the situation needs, then choose the smallest role that works.',
          blocks: [
            { type: 'table', head: ['Choose', 'When', 'Example'], rows: [
              ['<strong>Teach</strong>', 'The student does not yet have the skill or the step is new', 'Model the new label-printing step, then hand it back to Maya'],
              ['<strong>Wait</strong>', 'The student has the skill and a natural cue is present', 'Pause while Luis checks his picture sequence after break'],
              ['<strong>Consult</strong>', 'The decision belongs to someone else or follows a policy', 'Ask the work experience coordinator about a new shift that affects Maya’s bus'],
              ['<strong>Step back</strong>', 'Performance is steady and the workplace can support it', 'Move farther away and check in at set times'],
            ] },
            { type: 'coach', kind: 'tip', html: 'Ask once, in a few words. Then wait quietly. Some students need time to process, and repeating or rephrasing too soon makes them start over.' },
          ],
        },
        {
          id: 'm1-worked-example',
          kind: 'See it',
          title: 'Worked example: a change in hours',
          lead: 'See how a coach keeps the conversation with the employee.',
          blocks: [
            { type: 'scenario', html: 'Carla, Maya’s department lead, turns to Ben and asks, “Can Maya work Thursday from 1 to 4 this week instead of Tuesday morning?” Maya is restocking a few steps away.' },
            { type: 'predict', prompt: 'What would you do first?',
              options: ['Answer Carla, since you know Maya’s schedule', 'Turn to Maya so she can answer', 'Tell Carla you will check with the work experience coordinator'],
              responses: [
                'It’s quick, but it takes the conversation away from Maya and teaches Carla to ask Ben next time. See what Ben did instead.',
                'That’s what Ben did. The question is Maya’s to answer, so it stays with her.',
                'Checking with the coordinator is a good step, but it comes after Maya answers Carla herself. See how Ben handled it.',
              ] },
            { type: 'list', ordered: true, items: [
              '<strong>Redirect:</strong> Ben looks to Maya and says, “Maya, Carla has a question for you.”',
              '<strong>Wait:</strong> Ben stays quiet while Maya checks her calendar app.',
              '<strong>Support only as needed:</strong> If Maya asks, Ben helps her find Thursday on the calendar.',
              '<strong>Consult afterward:</strong> New hours can affect Maya’s bus and class time. Maya tells Carla she will confirm by tomorrow, then checks with the work experience coordinator.',
            ] },
            { type: 'coach', kind: 'say', html: '“Maya, Carla has a question for you.” Then let Maya answer.' },
          ],
        },
        {
          id: 'm1-compare',
          kind: 'Try it',
          title: 'Compare the coaching responses',
          lead: 'Same situation. Choose the response that builds Maya’s capability.',
          activity: { type: 'choice', items: [
            {
              id: 'm1-compare-hours',
              prompt: 'Carla asks Ben, “Can Maya work Thursday from 1 to 4 instead of Tuesday morning?” Which response is stronger?',
              options: [
                'Ben answers, “Sure, Thursday works,” because it is faster and he knows Maya’s schedule.',
                'Ben steps back and says, “Maya, Carla has a question for you.” Maya answers Carla herself.',
              ],
              answer: 1,
              explain: 'The question stays with the employee and protects Maya’s voice. Ben’s quick yes also skipped the bus and class check, which belongs to Maya and the work experience coordinator.',
            },
          ] },
        },
        {
          id: 'm1-two-students',
          kind: 'See it',
          title: 'Same skill, two students: redirecting to the student',
          lead: 'Redirecting a question to the student looks different depending on how the student communicates.',
          blocks: [
            { type: 'twoStudents',
              maya: 'Carla asks Ben whether Maya wants to restock aisle 5 or aisle 6 first. Ben says, “Maya, Carla has a question for you,” and steps back. Maya answers in her own words. After a few days, Carla asks Maya directly.',
              luis: 'Mr. Okafor asks Ben whether Luis wants to start with the conference room or the break room. Ben says, “Luis, Mr. Okafor is asking you,” then waits while Luis answers on his speech app. Ben helped Luis save quick phrases like “Yes,” “No,” and “Let me think.”',
              same: 'The question stays with the student. What changes is how much setup and wait time the student needs.' },
          ],
        },
        {
          id: 'm1-privacy',
          kind: 'Learn',
          title: 'Protecting privacy and student voice',
          lead: 'Information about a student belongs to the student and the program, not to the job site conversation.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Do', tone: 'gray', items: ['Speak to the student, not about the student', 'Ask the student before sharing anything personal', 'Share only what the student agrees to and policy allows', 'Redirect work questions to the student or supervisor'] },
              { title: 'Avoid', tone: 'coral', items: ['Discussing support needs in front of coworkers', 'Explaining a student’s disability to the workplace', 'Answering questions meant for the student', 'Sending student information by personal phone or text'] },
            ] },
            { type: 'callout', tone: 'gray', html: 'Disclosure and information sharing follow program policy and student or family consent.' },
          ],
        },
        {
          id: 'm1-who-acts',
          kind: 'Try it',
          title: 'Practice: who should act first?',
          lead: 'For each situation, choose who should act first. Read the explanation after each answer.',
          activity: { type: 'choice', items: [
            {
              id: 'm1-who-q1',
              prompt: 'A customer asks Maya where the pasta is.',
              options: ['Student', 'Supervisor', 'Job coach', 'Work experience coordinator'],
              answer: 0,
              explain: 'Maya answers the customer. Ben supports only if Maya asks or seems stuck after waiting.',
            },
            {
              id: 'm1-who-q2',
              prompt: 'A schedule change will affect Luis’s bus ride.',
              options: ['Job coach', 'Coworker', 'Work experience coordinator, with the student', 'Supervisor'],
              answer: 2,
              explain: 'The work experience coordinator handles transportation with the student. The coach consults, not decides.',
            },
            {
              id: 'm1-who-q3',
              prompt: 'The safety steps for the new floor scrubber at Luis’s site are unclear.',
              options: ['Coworker', 'Supervisor', 'Job coach', 'Student'],
              answer: 1,
              explain: 'Mr. Okafor, the supervisor, clarifies the safety steps before work continues. The coach then teaches them.',
            },
            {
              id: 'm1-who-pace',
              prompt: 'Mr. Okafor notices that Luis is taking longer than expected to reset the meeting rooms.',
              options: ['Supervisor, by telling Luis directly, with Ben part of the conversation', 'Supervisor, by telling only Ben so Ben can pass it on', 'Job coach, by resetting some rooms for Luis', 'Work experience coordinator'],
              answer: 0,
              explain: 'In the moment, Mr. Okafor can talk to Luis directly, just as he would with any employee. Ben joins the conversation, asks what time is expected, and builds pace into instruction. The overall student evaluation stays with Ben, and he includes Mr. Okafor’s feedback in it.',
            },
            {
              id: 'm1-who-behind',
              prompt: 'Luis is behind on wiping tables before the lunch crowd arrives.',
              options: ['Job coach, by wiping some tables to catch up', 'Coworker, by finishing the tables', 'Student, with the coach pointing to the next step or modeling one table'],
              answer: 2,
              explain: 'Luis does the work. Ben can point to the next step or model one table, then hand it back. He does not wipe tables to catch up.',
            },
          ] },
        },
        {
          id: 'm1-coworker',
          kind: 'Apply it',
          title: 'Apply it: a coworker’s question',
          lead: 'Write what you would say. Keep it short and respectful.',
          blocks: [
            { type: 'scenario', html: 'A coworker asks you, “So what’s wrong with him? Why does he need you here?” Luis is restocking in the next room.' },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm1-coworker-say', prompt: 'What can you say about your role without sharing anything about Luis? Who should the coworker talk to about work questions?' },
            ],
            model: [
              { type: 'scenario', html: '“I’m a job coach. I’m here to support Luis while he learns the job. If you have questions about the work, Luis or Mr. Okafor are the best people to ask.”' },
              { type: 'list', items: [
                'Explains the coach’s role, not anything about Luis',
                'Does not confirm or explain a disability or support need',
                'Stays brief and ordinary, then redirects to Luis and his supervisor',
              ] },
            ],
          },
        },
        {
          id: 'm1-checkpoint',
          kind: 'Checkpoint',
          title: 'Module checkpoint',
          lead: 'Answer each question. Your first answer is saved, and the explanation appears right away. The checkpoint counts for completion, not a score.',
          activity: { type: 'checkpoint', items: [
            {
              id: 'm1-cp-purpose',
              prompt: 'What does success in job coaching look like?',
              options: [
                'The student finishes every task, with the coach’s help as needed',
                'The supervisor relies on the coach to manage the student',
                'The coach is at the student’s side for every shift',
                'The coach is needed less and less as the student does the job more independently',
              ],
              answer: 3,
              explain: 'Job coaching exists so the student can do a real job as independently as possible. Success means the coach is needed less and less.',
            },
            {
              id: 'm1-cp-q1',
              prompt: 'Who is the worker and primary decision maker?',
              options: ['The student', 'The job coach', 'The workplace supervisor', 'The work experience coordinator'],
              answer: 0,
              explain: 'The student is the worker. Coaching protects that role.',
            },
            {
              id: 'm1-cp-q2',
              prompt: 'When is it appropriate for the coach to speak for the student?',
              options: [
                'Rarely: when the student asks for that help or it is needed for access, and only for the part the student wants communicated',
                'Whenever it saves time during a busy shift',
                'When the supervisor addresses the coach directly',
                'Never, under any circumstances',
              ],
              answer: 0,
              explain: 'Rarely, and only with the student’s direction or for access. A supervisor speaking to the coach is a cue to redirect, not to answer.',
            },
            {
              id: 'm1-cp-supervisor',
              prompt: 'Which decision belongs to the supervisor?',
              options: [
                'Whether to share the student’s disability information',
                'Work assignments, schedules, and the Workplace Standard',
                'The student’s performance evaluation',
                'Which prompts the coach uses during instruction',
              ],
              answer: 1,
              explain: 'Supervisors own work assignments, schedules, and the Workplace Standard, and may give informal feedback. The job coach handles performance feedback and evaluation. Disclosure belongs to the student and program.',
            },
            {
              id: 'm1-cp-standard',
              prompt: 'Which best describes the Workplace Standard?',
              options: [
                'Whatever the student can do with the coach’s help',
                'What the employer expects of any worker: completion, quality, pace, and independence, plus soft skills like punctuality and accepting feedback',
                'A lower standard set for students in the program',
                'The job coach’s personal expectations',
              ],
              answer: 1,
              explain: 'The Workplace Standard is the same for every worker. Supports can change how a student meets it, not what it is.',
            },
            {
              id: 'm1-cp-q4',
              prompt: 'What relationship should coaching strengthen over time?',
              options: [
                'Between the coach and the supervisor',
                'Between the student and the coach',
                'Among the student, supervisor, and coworkers',
                'Between the work experience coordinator and the employer',
              ],
              answer: 2,
              explain: 'Coaching should strengthen the direct relationship among the student, supervisor, and coworkers, so the job does not depend on the coach.',
            },
          ] },
        },
        {
          id: 'm1-questions',
          kind: 'Your questions',
          title: 'What questions do you still have?',
          lead: 'Your supervisor reads these and will follow up with you. Write a question, or check the box if you have none right now. One is required to finish the module.',
          activity: { type: 'questions', items: [
            { id: 'm1-questions-q', prompt: 'Your questions about Module 1' },
          ] },
        },
        {
          id: 'm1-job-site',
          kind: 'Job-site action',
          title: 'Job-site action',
          lead: 'Try this at your next site visit, then come back and record what happened. You can finish the module now and record this later.',
          blocks: [
            { type: 'callout', tone: 'dark', html: 'At your next site visit, notice one moment when waiting or redirecting would preserve the student’s role.' },
          ],
          activity: { type: 'action', id: 'm1-action', prompt: 'Notice one moment when waiting or redirecting would preserve the student’s role.' },
        },
      ],
    },
    {
      id: 'm2',
      label: 'Module 2',
      title: 'Student-centered supports and accommodations',
      time: '20 to 25 minutes',
      learn: 'Choose and test workplace supports and accommodations with the student',
      question: 'Whose experience of the barrier am I starting from?',
      art: 'supportChoice',
      outcomes: [
        'Begin with the student’s goal, preferences, communication, and experience of a barrier.',
        'Distinguish an accommodation from doing the task for the student.',
        'Involve each student in selecting and testing supports, through choice or through acceptance.',
        'Teach the student to use a support, then decide whether to keep, revise, or replace it.',
      ],
      screens: [
        {
          id: 'm2-goals',
          kind: 'Learn',
          title: 'What you will be able to do',
          lead: 'Choose workplace supports with the student, test them during real work, and revise them using evidence. By the end of this module you will be able to:',
          blocks: [
            { type: 'outcomes' },
            { type: 'callout', tone: 'coral', html: '<strong>Why it matters:</strong> a support the student didn’t choose or accept is a support the student stops using.' },
          ],
        },
        {
          id: 'm2-shift',
          kind: 'Learn',
          title: 'Change the question you ask',
          lead: 'This module is about one shift in thinking.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Instead of asking', tone: 'gray', items: ['“How can I help the student finish this task?”'] },
              { title: 'Ask', tone: 'yellow', items: ['“What can the student use or change so I am needed less?”'] },
            ] },
            { type: 'callout', tone: 'dark', html: 'Using an accommodation is not the opposite of independence. A good support lets a person do the work with less help from someone else.' },
          ],
        },
        {
          id: 'm2-terms',
          kind: 'Learn',
          title: 'Plain-language definitions',
          lead: 'Read these terms before you plan a support.',
          blocks: [
            { type: 'table', head: ['Term', 'What it means'], rows: [
              ['<strong>Barrier</strong>', 'Something in the task, tools, or environment that makes the work harder to access or complete'],
              ['<strong>Accommodation</strong>', 'A change in how the student accesses the task or environment that keeps the essential work with the student whenever possible'],
              ['<strong>Essential work</strong>', 'The result the job actually requires, such as correctly stocked shelves, not one particular way of getting there'],
              ['<strong>Independence</strong>', 'Doing the work without a job coach. The student can still use tools, technology, changes to the work area, and natural supports.'],
            ] },
          ],
        },
        {
          id: 'm2-access',
          kind: 'Learn',
          title: 'An accommodation changes access. It does not take over.',
          lead: 'Compare supports that keep the work with the student and actions that move the work to the coach.',
          blocks: [
            { type: 'table', head: ['Barrier', 'Accommodation: student still does the work', 'Taking over: coach does the work'], rows: [
              ['Remembering steps', 'Photo checklist the student follows', 'Coach reads each step aloud every time'],
              ['Sorting accuracy', 'Labeled bins with pictures', 'Coach sorts the hard items'],
              ['Asking for help', 'Prepared request script', 'Coach asks the supervisor for the student'],
              ['Folding precision', 'Folding guide or jig', 'Coach folds the difficult pieces'],
            ] },
            { type: 'callout', tone: 'yellow', html: 'A useful support reduces a barrier and increases access, participation, safety, or independence.' },
            { type: 'callout', tone: 'dark', html: 'An accommodation changes how the student meets the Workplace Standard, not what the standard is.' },
          ],
        },
        {
          id: 'm2-ask',
          kind: 'Learn',
          title: 'Start with the student: ask, listen, offer, confirm',
          lead: 'Use this routine before suggesting any support. Adult preference alone is not evidence that a support works.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Ask:</strong> “What part of this is hard?” Ask the way you usually communicate with this student. Then give them time to answer in their own way.',
              '<strong>Listen:</strong> Note the student’s words and what you observe. Do not finish the answer for them.',
              '<strong>Offer:</strong> Suggest two or three supports the student could try. Keeping things the way they are is always one of the choices.',
              '<strong>Confirm:</strong> The student chooses what to try, or shows you whether it works: by telling you, or by using it or not using it. Agree on how you will both know it is working.',
            ] },
            { type: 'coach', kind: 'tip', html: 'Give the student the time and the way to answer in their own mode. Ask Luis one short question the way you usually talk with him, then wait while he answers on his speech app. Don’t answer for him or move on while he types.' },
          ],
        },
        {
          id: 'm2-participation',
          kind: 'Learn',
          title: 'Every student takes part, in different ways',
          lead: 'Not every student can name a barrier or choose between options yet. Every student can still take part.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Some students can', tone: 'yellow', items: ['Name what is hard', 'Look at options and pick one to try', 'Tell you whether it worked'] },
              { title: 'Other students first need', tone: 'gray', items: ['You to introduce a support, then teach and model it', 'Guided choices between two options', 'Time to try it before they can respond'] },
            ] },
            { type: 'p', html: 'Students can tell you whether a support works by speaking, picking from pictures, using AAC, a rating scale, showing you, or simply choosing to use it again. Over time, help each student make more of the choices.' },
            { type: 'coach', kind: 'trap', html: 'Ben gives Luis a new picture sequence and decides it doesn’t work when Luis ignores it. No one showed Luis how to use it.' },
            { type: 'coach', kind: 'tip', html: 'Not using a support is feedback, once you know the student was taught how to use it. Until then, it may just mean “I don’t know how yet.”' },
          ],
        },
        {
          id: 'm2-workwise',
          kind: 'Learn',
          title: 'The support trial loop',
          lead: 'Every workplace support decision follows the same six steps. After Decide, the loop starts again if the support is revised or replaced.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Identify:</strong> Name the specific barrier, from what the student tells or shows you and what you observe.',
              '<strong>Explore:</strong> List more than one possible solution.',
              '<strong>Choose:</strong> The student chooses what to try, or accepts or turns down what the team offers.',
              '<strong>Try:</strong> Teach the student how to use the support, then test it during an authentic work task.',
              '<strong>Collect:</strong> Gather performance information and student feedback.',
              '<strong>Decide:</strong> Keep, revise, replace, or discontinue.',
            ] },
            { type: 'coach', kind: 'tip', html: 'Ask your work experience coordinator which tools you can borrow for a trial before anyone buys something new.' },
            { type: 'callout', tone: 'gray', html: 'This loop comes from our program’s WorkWISE grant: Workplace Independence Through Supports and Exploration.' },
          ],
        },
        {
          id: 'm2-barriers',
          kind: 'Learn',
          title: 'Barrier categories and supports to explore',
          lead: 'Name the barrier first. The supports listed are ideas to try with the student, not set answers.',
          blocks: [
            { type: 'table', head: ['Barrier category', 'You might observe or hear', 'Supports to explore'], rows: [
              ['Task sequence and memory', 'Skips or repeats steps, loses place after interruptions', 'Photo checklist, reusable writing tablet, dry-erase schedule, labeled bins'],
              ['Time and pace', 'Unsure when to start, stop, or move on', 'Visual timer, tactile or vibrating timer, talking timer'],
              ['Organization and accuracy', 'Miscounts, misplaces items', 'Label maker, large-display calculator, tally counter'],
              ['Communication and self-advocacy', 'Waits instead of asking, unsure how to request help', 'Prepared request script, voice recorder when permitted, visual choice system'],
              ['Sensory and attention', 'Covers ears, leaves area during noise, glances away often', 'Hearing protection when safe, task lighting, anti-glare support, visual boundary, planned quiet break'],
              ['Physical access and endurance', 'Shifts weight, slows over a shift, difficulty gripping', 'Anti-fatigue mat, ergonomic writing tool, folding guide, task jig or fixture'],
              ['Visual access', 'Leans close to labels, misreads small print', 'Magnifier, high-contrast labels, enlarged directions'],
            ] },
            { type: 'callout', tone: 'gray', html: 'Before any trial, confirm workplace rules, hygiene, hearing and visibility requirements, data privacy, and task safety.' },
          ],
        },
        {
          id: 'm2-worked-example',
          kind: 'See it',
          title: 'Worked example: the support trial loop with Luis',
          lead: 'Luis loses his place while resetting a meeting room. Interruptions make restarting hard.',
          blocks: [
            { type: 'predict', prompt: 'What would you do first?',
              options: ['Get Luis a visual timer', 'Ask Luis what makes restarting hard', 'Tell Luis each next step yourself'],
              responses: [
                'A timer is a common first idea, but it’s a guess. Ben doesn’t know the barrier yet, and losing his place isn’t about time. See how Ben finds out first.',
                'That’s what Ben did. Starting with what Luis tells or shows him keeps the support tied to the real barrier.',
                'That gets the room reset today, but it puts Ben in charge of the steps and is hard to fade. See what Ben tried instead.',
              ] },
            { type: 'table', head: ['Step', 'What the team did'], rows: [
              ['<strong>Identify</strong>', 'On his speech app, Luis typed, “People talk. I forget.” Ben saw him restart from step 1 twice.'],
              ['<strong>Explore</strong>', 'Picture sequence on the cart, colored tape on finished tables, a coworker check-in'],
              ['<strong>Choose</strong>', 'Luis chose his picture sequence with a clip he can move to mark his place.'],
              ['<strong>Try</strong>', 'Ben showed Luis how to move the clip after each step, modeled it once, then handed it back. Luis used it during three normal room resets.'],
              ['<strong>Collect</strong>', 'Restarts from step 1 dropped from 2 to 0. Luis tapped “good” and pointed at the clip.'],
              ['<strong>Decide</strong>', 'Keep the picture sequence. Next, fade Ben’s check-ins.'],
            ] },
          ],
        },
        {
          id: 'm2-compare',
          kind: 'Try it',
          title: 'Compare the coaching responses',
          lead: 'Luis’s team is choosing a support.',
          activity: { type: 'choice', items: [
            {
              id: 'm2-compare-timer',
              prompt: 'Which response is stronger?',
              options: [
                'Ben asks Luis what makes restarting hard, waits while he answers on his speech app, offers three options, and lets Luis choose one to try during real work.',
                'Ben buys a visual timer because timers often help people stay on task.',
              ],
              answer: 0,
              explain: 'A support is useful only when it addresses the specific barrier and works for this student in this workplace. A timer does not solve losing place.',
            },
          ] },
        },
        {
          id: 'm2-trial',
          kind: 'Try it',
          title: 'Practice: plan a support trial',
          lead: 'Maya has just rotated to the café. During the lunch rush she loses track of which order comes next.',
          blocks: [
            { type: 'p', html: 'The team is considering three options:' },
            { type: 'list', items: [
              '<strong>A.</strong> A ticket rail where orders hang in order, oldest on the left',
              '<strong>B.</strong> A highlighter to mark finished items on each ticket',
              '<strong>C.</strong> Ben tells Maya the next order each time she finishes one',
            ] },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm2-trial-plan', prompt: 'Write (1) the barrier in observable terms, (2) which options are accommodations and why, (3) which one you would offer Maya to try, and (4) what data and student feedback would show whether it works.' },
            ],
            model: [
              { type: 'list', items: [
                '<strong>Barrier:</strong> During the lunch rush, Maya starts the wrong order or waits because she cannot tell which order is next.',
                '<strong>Accommodations:</strong> A and B change access and keep the work with Maya. C replaces Maya’s own checking with a coach prompt and is hard to fade.',
                '<strong>Trial:</strong> Offer A and B. Maya chooses. The choice belongs to Maya when both are reasonable. Teach her how to use the one she picks, such as where to hang tickets and when to highlight, before judging whether it works.',
                '<strong>Evidence:</strong> Orders started in the right sequence, prompts needed, time per order, and Maya’s own view of the support.',
              ] },
            ],
          },
        },
        {
          id: 'm2-headphones',
          kind: 'Apply it',
          title: 'Apply it: a support with a safety catch',
          lead: 'Write how the team should proceed.',
          blocks: [
            { type: 'scenario', html: 'Luis’s noise-reducing headphones help in the loud cafeteria where he empties trash, but they may block the fire alarm and Mr. Okafor’s voice.' },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm2-headphones-plan', prompt: 'What should the team check first? How does Luis stay involved in the decision?' },
            ],
            model: [
              { type: 'list', ordered: true, items: [
                'Check workplace rules for alarms, hearing, and communication in that area with Mr. Okafor and the work experience coordinator.',
                'Ask Luis which sounds are hardest and when. Wait while he answers on his speech app.',
                'Explore safer options with Luis, such as ear protection that lets alarms through, a visual alarm, or a planned quiet break.',
                'Trial only an approved option, then collect performance information and Luis’s feedback.',
              ] },
            ],
          },
        },
        {
          id: 'm2-two-students',
          kind: 'See it',
          title: 'Same skill, two students: finding the right support',
          lead: 'Both students help decide on a support. They just do it in different ways.',
          blocks: [
            { type: 'twoStudents',
              maya: 'Ben asks Maya what makes the lunch rush hard. She says, “I lose which order is next.” Ben offers a ticket rail or a highlighter, and Maya picks the rail. After a week she tells Ben she wants to keep it.',
              luis: 'Ben sees Luis restart from step 1 after interruptions. He shows Luis two options, modeling each one: a picture sequence with a clip, and colored tape. Luis points to the clip. Over three room resets he moves the clip on his own, which tells Ben it works.',
              same: 'The student helps decide. Maya tells Ben what works. Luis shows him.' },
          ],
        },
        {
          id: 'm2-checkpoint',
          kind: 'Checkpoint',
          title: 'Module checkpoint',
          lead: 'Answer each question. Your first answer is saved, and the explanation appears right away. The checkpoint counts for completion, not a score.',
          activity: { type: 'checkpoint', items: [
            {
              id: 'm2-cp-start',
              prompt: 'When you are deciding on an appropriate accommodation, what starts the process?',
              options: ['A specific barrier, based on what the student tells or shows you and what you observe', 'A support that has worked for other students', 'The supervisor’s request for a tool', 'A list of tools the program already owns'],
              answer: 0,
              explain: 'Start with a specific barrier, from what the student tells or shows you and what you observe. Supports come later, as options to try.',
            },
            {
              id: 'm2-cp-access',
              prompt: 'Which of these is an accommodation, not doing the task for the student?',
              options: ['The coach sorts the hard items', 'The coach asks the supervisor for the student', 'Labeled bins with pictures the student uses to sort', 'The coach reads each step aloud every time'],
              answer: 2,
              explain: 'An accommodation changes access while the student still does the essential work. The other choices move the work to the coach.',
            },
            {
              id: 'm2-cp-choose',
              prompt: 'Who chooses among reasonable support options?',
              options: ['The job coach', 'The student, whenever possible', 'The supervisor', 'The work experience coordinator'],
              answer: 1,
              explain: 'The student chooses whenever possible. When a student can’t choose yet, the team offers options and the student’s acceptance decides, shown in words, with AAC, or by whether they use it.',
            },
            {
              id: 'm2-cp-taught',
              prompt: 'Luis isn’t using his new picture sequence. What should you check first?',
              options: ['Whether a different support would work better', 'Whether the supervisor wants him to use it', 'Nothing. Not using it means it doesn’t work.', 'Whether he was taught how to use it'],
              answer: 3,
              explain: 'Not using a support can mean “no” or “I don’t know how yet.” Make sure he was taught to use it before you decide.',
            },
            {
              id: 'm2-cp-evidence',
              prompt: 'What evidence ends a trial with a decision?',
              options: ['Performance information and the student’s feedback', 'The coach’s impression of how it went', 'How much the support cost', 'Whether the supervisor likes it'],
              answer: 0,
              explain: 'Performance information and student feedback lead to a decision: keep, revise, replace, or discontinue.',
            },
          ] },
        },
        {
          id: 'm2-questions',
          kind: 'Your questions',
          title: 'What questions do you still have?',
          lead: 'Your supervisor reads these and will follow up with you. Write a question, or check the box if you have none right now. One is required to finish the module.',
          activity: { type: 'questions', items: [
            { id: 'm2-questions-q', prompt: 'Your questions about Module 2' },
          ] },
        },
        {
          id: 'm2-job-site',
          kind: 'Job-site action',
          title: 'Job-site action',
          lead: 'Do one of these, then come back and record it. You can finish the module now and record this later.',
          blocks: [
            { type: 'cards', items: [
              { title: 'At your next site visit', tone: 'yellow', items: ['Use the support trial loop for one barrier. Find out what the student tells or shows you before you suggest a support, and teach the support before you judge it.'] },
              { title: 'Or, from past practice', tone: 'gray', items: ['Describe a time a support was already found and tried at your site: what the barrier was, what the student told or showed you, how the support was taught, and what showed it worked.'] },
            ] },
          ],
          activity: { type: 'action', id: 'm2-action', prompt: 'Do one: use the support trial loop for one barrier at your next site visit, or describe a time a support was already found and tried at your site. Include the barrier, what the student told or showed you, how the support was taught, and what showed it worked.' },
        },
      ],
    },
    {
      id: 'm3',
      label: 'Module 3',
      title: 'Task analysis, task hierarchy, and the Workplace Standard',
      time: '30 to 35 minutes',
      learn: 'Build and use a task analysis that shows where training begins',
      question: 'Could another coach observe and teach every step exactly as written?',
      art: 'taskSteps',
      outcomes: [
        'Explain what a task analysis is and why coaching decisions start from one.',
        'Break a workplace task into observable steps, at the right step size for the student.',
        'Confirm the steps and the Workplace Standard with the workplace before teaching.',
        'Assess each step to find where training begins.',
        'Name the student’s next target on the way to the Workplace Standard.',
        'Plan for the student to generalize the skill: to use it in new settings and conditions, and to keep it over time.',
      ],
      screens: [
        {
          id: 'm3-goals',
          kind: 'Learn',
          title: 'What you will be able to do',
          lead: 'Turn a complete workplace task into observable steps connected to the Workplace Standard. By the end of this module you will be able to:',
          blocks: [
            { type: 'outcomes' },
            { type: 'callout', tone: 'coral', html: '<strong>Why it matters:</strong> clearly defined steps help the student and staff know exactly what is expected at every point in the task.' },
          ],
        },
        {
          id: 'm3-why',
          kind: 'Learn',
          title: 'The task analysis is your teaching plan',
          lead: 'Almost every decision in the rest of this course starts from a task analysis.',
          blocks: [
            { type: 'table', head: ['The task analysis tells you', 'You will use it in'], rows: [
              ['Which steps the student can already do, and where training begins', 'This module'],
              ['Which steps to teach first, and in what order', 'Module 4: Chaining'],
              ['Which steps need a prompt, and which prompt', 'Module 5: Prompts and fading'],
              ['What to record on each visit', 'Module 7: Observation and data'],
              ['When the student is ready for you to step back', 'Fading, in Modules 5 and 8'],
            ] },
            { type: 'cards', items: [
              { title: 'Who builds it', tone: 'yellow', items: ['The work experience coordinator builds the task analysis. When the workplace supervisor is able and available, they build it together. At other sites, the supervisor gives input about how the task is done, or reviews and approves the finished task analysis.', 'A job coach may build one too, if comfortable. Either way, the coach teaches from it and helps keep it accurate.', 'One workplace may have several task analyses, one for each task in the student’s job.'] },
            ] },
            { type: 'coach', kind: 'tip', html: 'Training begins where skill ends. Teach the steps the student can’t do yet, not the ones they already can.' },
          ],
        },
        {
          id: 'm3-terms',
          kind: 'Learn',
          title: 'Plain-language definitions',
          lead: 'You will use these terms in every remaining module.',
          blocks: [
            { type: 'table', head: ['Term', 'What it means'], rows: [
              ['<strong>Task analysis</strong>', 'A written or visual breakdown of a complete task into observable steps that can be taught and measured'],
              ['<strong>Task hierarchy</strong>', 'The ordered relationship among the whole job, major task parts, individual steps, and smaller actions when a step needs more breakdown'],
              ['<strong>Observable step</strong>', 'One action with a visible result that two people would agree did or did not happen'],
              ['<strong>Workplace Standard</strong>', 'What the workplace expects of any worker doing this task: completion, quality and safety, pace, and independence. It tells you when a step or task is done to expectations.'],
              ['<strong>Baseline</strong>', 'A record of how the student does each step at the start, before teaching or a new support begins'],
            ] },
          ],
        },
        {
          id: 'm3-hierarchy',
          kind: 'Learn',
          title: 'The task hierarchy',
          lead: 'Break a job down only as far as the student needs. Here is one level of Luis’s job, from the top down.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Whole job:</strong> custodial aide at a community building',
              '<strong>Major task:</strong> reset a meeting room',
              '<strong>Major part:</strong> clean the tables',
              '<strong>Step:</strong> spray the approved cleaner on one table',
              '<strong>Smaller actions, only if needed:</strong> check the label, point the nozzle at the table, spray two times',
            ] },
            { type: 'callout', tone: 'gray', html: 'Only break a step into smaller actions when the student can’t do it reliably as written.' },
          ],
        },
        {
          id: 'm3-worked-example',
          kind: 'See it',
          title: 'Worked example: reset a meeting room',
          lead: 'Luis’s task analysis has four major parts and nine observable steps.',
          blocks: [
            { type: 'table', head: ['Major part', 'Observable steps'], rows: [
              ['<strong>1. Gather supplies</strong>', '1. Take the cart with cleaner, cloth, and trash bags to the room'],
              ['<strong>2. Clear the room</strong>', '2. Throw away trash from tables and floor<br>3. Put items left behind in the lost-and-found bin on the cart'],
              ['<strong>3. Clean the tables</strong>', '4. Spray the approved cleaner on one table<br>5. Wipe the whole table, left to right<br>6. Check the table for spots or wet areas, and wipe again if needed'],
              ['<strong>4. Reset and return</strong>', '7. Push in four chairs at each table<br>8. Return the cart to the supply closet<br>9. Tell Mr. Okafor the room is ready'],
            ] },
          ],
        },
        {
          id: 'm3-criteria',
          kind: 'Learn',
          title: 'The Workplace Standard for the same task',
          lead: 'The Workplace Standard tells you and the student when the task is done right.',
          blocks: [
            { type: 'table', head: ['Part', 'Workplace Standard for this task'], rows: [
              ['<strong>Safety</strong>', 'Uses the approved cleaner and amount. Does not spray near people or electronics.'],
              ['<strong>Quality</strong>', 'No trash, crumbs, spots, or wet areas. Four chairs pushed in at each table.'],
              ['<strong>Completion</strong>', 'Lost items in the bin, cart returned, Mr. Okafor told the room is ready.'],
              ['<strong>Pace</strong>', 'Confirm with the supervisor, for example one room in 15 minutes.'],
              ['<strong>Independence</strong>', 'Gets the cart, starts, and checks the room without prompts.'],
            ] },
            { type: 'callout', tone: 'yellow', html: 'The Workplace Standard comes from the workplace. Ask for it; don’t invent it. It is the same for Luis as for any worker.' },
          ],
        },
        {
          id: 'm3-observable',
          kind: 'Learn',
          title: 'What makes a step observable',
          lead: 'Rewrite vague steps so anyone could see whether they happened.',
          blocks: [
            { type: 'table', head: ['Vague step', 'Observable step'], rows: [
              ['Clean the room', 'Wipe the whole table, left to right'],
              ['Be careful with chemicals', 'Spray the approved cleaner on one table, away from people and electronics'],
              ['Understand the schedule', 'Check the schedule card and start the first task on it'],
              ['Finish correctly', 'Return the cart to the closet and tell the supervisor the room is ready'],
            ] },
            { type: 'list', items: [
              'Starts with an action verb',
              'One action and one visible result',
              'Avoids words like understand, careful, or appropriately',
            ] },
          ],
        },
        {
          id: 'm3-observable-check',
          kind: 'Try it',
          title: 'Practice: is the step observable?',
          lead: 'Decide whether two people watching would agree that each step did or did not happen.',
          activity: { type: 'choice', items: [
            {
              id: 'm3-obs-q1',
              prompt: '“Do a good job on the shelf.”',
              options: ['Observable', 'Not observable'],
              answer: 1,
              explain: '“A good job” means different things to different people. Try: “Pull each item to the front edge of the shelf.”',
            },
            {
              id: 'm3-obs-q2',
              prompt: '“Push in four chairs at each table.”',
              options: ['Observable', 'Not observable'],
              answer: 0,
              explain: 'One action, one visible result. Anyone could count the chairs.',
            },
            {
              id: 'm3-obs-q3',
              prompt: '“Remember to be safe with the cleaner.”',
              options: ['Observable', 'Not observable'],
              answer: 1,
              explain: '“Remember” and “safe” can’t be seen. Try: “Spray cleaner only on the table, away from people.”',
            },
          ] },
        },
        {
          id: 'm3-confirm',
          kind: 'Learn',
          title: 'Confirm the steps before you teach',
          lead: 'A task analysis is a draft until the workplace confirms it and you walk through it with the student.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Ask:</strong> ask the supervisor for the Workplace Standard and any required order. Your work experience coordinator may already know it, so check with them first.',
              '<strong>Watch:</strong> observe a skilled coworker do the task.',
              '<strong>Walk through:</strong> go through the steps with the student and find out what they already do.',
              '<strong>Check rules:</strong> note site rules for safety, hygiene, and equipment.',
              '<strong>Revise:</strong> remove extra steps and add missing ones.',
            ] },
            { type: 'coach', kind: 'trap', html: 'Ben writes the steps from memory and teaches Luis to push in the chairs first. Mr. Okafor wants the chairs pushed in after the tables are wiped, so the chairs don’t get dirty. Luis learns it the wrong way and has to relearn it.' },
          ],
        },
        {
          id: 'm3-baseline',
          kind: 'See it',
          title: 'Assess each step to find where training begins',
          lead: 'On the first day, ask the student to do the whole task with no added help, when it is safe. Record each step as done independently (+) or not yet (−). That record is the baseline. Teaching starts the same day.',
          blocks: [
            { type: 'table', head: ['Luis’s step', 'First day (baseline)'], rows: [
              ['1. Take the cart to the room', '+'],
              ['2. Throw away trash', '+'],
              ['3. Items to lost and found', '+'],
              ['4. Spray cleaner on one table', '−'],
              ['5. Wipe the whole table', '−'],
              ['6. Check for spots', '−'],
              ['7. Push in chairs', '+'],
              ['8. Return the cart', '+'],
              ['9. Tell Mr. Okafor', '−'],
            ] },
            { type: 'predict', prompt: 'Where should Ben start teaching?',
              options: ['At step 1, teaching the whole task from the beginning', 'At the steps Luis can’t do yet: 4, 5, 6, and 9', 'At whichever step Ben thinks is hardest'],
              responses: [
                'Luis already does steps 1, 2, 7, and 8 on his own. Reteaching them wastes his time and adds prompts he doesn’t need.',
                'That’s it. Training begins where skill ends. Ben records the baseline once, then starts teaching those steps the same day.',
                'Ben’s guess may be wrong. The baseline shows exactly which steps need teaching.',
              ] },
            { type: 'p', html: '<strong>Ben starts teaching steps 4, 5, 6, and 9 that same day,</strong> and keeps recording each step as he teaches. He leaves the steps Luis already does alone. On any step that affects safety, step in and record it as not yet.' },
          ],
        },
        {
          id: 'm3-path',
          kind: 'Learn',
          title: 'Building toward the Workplace Standard',
          lead: 'Students rarely meet the whole standard at once. Most build toward it in this order.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Starts the task:</strong> gathers the materials and begins without repeated prompts.',
              '<strong>Completes it:</strong> does every step, even if some need fixing.',
              '<strong>Meets quality:</strong> checks the work, finds errors, and fixes them.',
              '<strong>Meets pace:</strong> works at the speed the workplace expects.',
              '<strong>Works independently:</strong> needs help only now and then, to solve a problem.',
            ] },
            { type: 'callout', tone: 'yellow', html: 'Teach accuracy before speed. Work on pace once the student does the task correctly, and fade your support once the student meets the whole standard consistently.' },
            { type: 'coach', kind: 'tip', html: 'Find the student’s place on the path. Luis starts and finishes the room, but he can’t yet spray the cleaner or check for spots. His next targets are completion and quality, not speed.' },
          ],
        },
        {
          id: 'm3-two-students',
          kind: 'See it',
          title: 'Same skill, two students: sizing the steps',
          lead: 'A good task analysis fits the student. The task can be similar while the steps are very different.',
          blocks: [
            { type: 'twoStudents',
              maya: 'Maya’s task analysis for facing a grocery shelf has 6 broad steps, such as “Pull every item to the front edge.” She keeps them as a checklist on her phone and checks off each one.',
              luis: 'Luis’s task analysis for resetting a meeting room started with 9 steps. Ben broke the cleaning steps into smaller actions, for 14 steps in all, each with a photo in Luis’s picture sequence.',
              same: 'Observable steps, at the size the student needs. Maya’s steps are bigger. Luis’s are smaller and pictured.' },
          ],
        },
        {
          id: 'm3-transfer',
          kind: 'Learn',
          title: 'Plan for the student to generalize and keep the skill',
          lead: 'A skill isn’t learned until it lasts and works in new conditions.',
          blocks: [
            { type: 'table', head: ['Term', 'What it means'], rows: [
              ['<strong>Generalization</strong>', 'Using the skill with different people, materials, places, or times'],
              ['<strong>Maintenance</strong>', 'Keeping the skill weeks after teaching ends'],
            ] },
            { type: 'list', items: [
              'When possible, practice in different rooms, with different supervisors, and at busy times',
              'Check the skill again two and four weeks after it is mastered',
              'Write these checks into the teaching plan from the start',
            ] },
            { type: 'callout', tone: 'gray', html: '<strong>What research shows:</strong> a review of 75 experiments found that people with significant disabilities learned many work tasks, but few studies checked whether the skills generalized or lasted. Plan for it. (Cannella-Malone & Schaefer, 2017, <em>Career Development and Transition for Exceptional Individuals</em>, 40(2))' },
          ],
        },
        {
          id: 'm3-practice',
          kind: 'Try it',
          title: 'Practice: improve a task analysis',
          lead: 'Maya’s initial task analysis for facing a shelf has three vague steps: “Get ready,” “Do the shelf,” and “Finish up.”',
          activity: {
            type: 'write',
            items: [
              { id: 'm3-practice-steps', prompt: 'Rewrite Maya’s three steps so they are observable. Then name one thing you would confirm with Carla before teaching.' },
            ],
            model: [
              { type: 'list', items: [
                '<strong>Get ready:</strong> “Take the stocking cart to the start of aisle 5.”',
                '<strong>Do the shelf:</strong> “Pull every item to the front edge, label facing out.”',
                '<strong>Finish up:</strong> “Return the cart and tell Carla the aisle is done.”',
                '<strong>Confirm with Carla:</strong> the order of the aisles, how items should face, how long an aisle should take, and anything that must never be moved.',
              ] },
            ],
          },
        },
        {
          id: 'm3-machine',
          kind: 'Apply it',
          title: 'Apply it: “Use the machine safely”',
          lead: 'At the café, Maya’s task analysis for the dish room includes this step.',
          blocks: [
            { type: 'scenario', html: 'Step 4: Use the dish machine safely.' },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm3-machine-step', prompt: 'What smaller actions does this step hide? Which standards must the workplace confirm before teaching begins?' },
            ],
            model: [
              { type: 'list', items: [
                'Break it into the approved setup, protective equipment, loading pattern, start sequence, and how to stop the machine.',
                'Confirm the stop conditions, such as an alarm, a jam, or a spill, and who Maya tells.',
                'Confirm what “done” looks like: racks unloaded, area dry, machine off or ready.',
                'Rosa or the café supervisor confirms each item before Ben teaches it.',
              ] },
            ],
          },
        },
        {
          id: 'm3-checkpoint',
          kind: 'Checkpoint',
          title: 'Module checkpoint',
          lead: 'Answer each question. Your first answer is saved, and the explanation appears right away. The checkpoint counts for completion, not a score.',
          activity: { type: 'checkpoint', items: [
            {
              id: 'm3-cp-observable',
              prompt: 'What makes a step observable?',
              options: ['It is written in the supervisor’s words', 'It describes what the student should understand', 'It is short', 'It names one action with a visible result that two people would agree happened'],
              answer: 3,
              explain: 'An observable step names one action with a visible result, so anyone watching would agree whether it happened.',
            },
            {
              id: 'm3-cp-smaller',
              prompt: 'When does a step need to be broken into smaller actions?',
              options: ['Always, for every student', 'When the student can’t do the step reliably as written', 'When the supervisor asks for more detail', 'Never; smaller steps confuse students'],
              answer: 1,
              explain: 'Break a step down only as far as the student needs.',
            },
            {
              id: 'm3-cp-standard',
              prompt: 'Who sets the Workplace Standard for a task?',
              options: ['The job coach', 'The student alone', 'The workplace (the employer or supervisor) or the work experience coordinator', 'Whoever wrote the task analysis'],
              answer: 2,
              explain: 'The workplace sets the Workplace Standard, and the work experience coordinator often already knows it. The coach asks for it and confirms it before teaching.',
            },
            {
              id: 'm3-cp-baseline',
              prompt: 'Why assess each step before teaching?',
              options: ['To find the steps the student can’t do yet, because training begins where skill ends', 'To give the student a grade', 'To show the supervisor the student needs a coach', 'It isn’t needed if the coach knows the student'],
              answer: 0,
              explain: 'The assessment shows which steps need teaching, so you don’t reteach what the student already does.',
            },
            {
              id: 'm3-cp-pace',
              prompt: 'When should you start working on a student’s pace?',
              options: ['First, so the student keeps up', 'Once the student does the task correctly', 'Only if the supervisor complains', 'Never; pace is not part of the Workplace Standard'],
              answer: 1,
              explain: 'Teach accuracy before speed. Pace is part of the Workplace Standard, and you work on it once the steps and quality are right.',
            },
            {
              id: 'm3-cp-builder',
              prompt: 'Who builds the task analysis in our program?',
              options: ['The work experience coordinator, with the supervisor’s input, or a job coach who feels comfortable doing it', 'Only the supervisor', 'The student', 'Nobody; coaches teach from memory'],
              answer: 0,
              explain: 'The work experience coordinator builds it, with the supervisor’s input or approval. A job coach may build one too, if comfortable. The coach always teaches from it.',
            },
          ] },
        },
        {
          id: 'm3-questions',
          kind: 'Your questions',
          title: 'What questions do you still have?',
          lead: 'Your supervisor reads these and will follow up with you. Write a question, or check the box if you have none right now. One is required to finish the module.',
          activity: { type: 'questions', items: [
            { id: 'm3-questions-q', prompt: 'Your questions about Module 3' },
          ] },
        },
        {
          id: 'm3-job-site',
          kind: 'Job-site action',
          title: 'Job-site action',
          lead: 'Do one of these, then come back and record it. You can finish the module now and record this later.',
          blocks: [
            { type: 'cards', items: [
              { title: 'At your next site visit', tone: 'yellow', items: ['Choose one real task. Get or build its task analysis, confirm the steps and the Workplace Standard with the workplace, and assess each step before you teach.'] },
              { title: 'Or, from past practice', tone: 'gray', items: ['Describe a task analysis already in use at your site: who built it, how the steps and the Workplace Standard were confirmed, and how each step was assessed before teaching.'] },
            ] },
          ],
          activity: { type: 'action', id: 'm3-action', prompt: 'Do one: choose one real task. Get or build its task analysis, confirm the steps and the Workplace Standard with the workplace, and assess each step before you teach. Or: describe a task analysis already in use at your site: who built it, how the steps and the Workplace Standard were confirmed, and how each step was assessed before teaching.' },
        },
      ],
    },
    {
      id: 'm4',
      label: 'Module 4',
      title: 'Systematic instruction and chaining',
      time: '30 to 35 minutes',
      learn: 'Teach a task step by step with forward, backward, or total-task chaining',
      question: 'Which steps is the student learning right now, and what happens during the rest?',
      art: 'chainLinks',
      outcomes: [
        'Explain chaining and how it builds on the task analysis.',
        'Compare forward chaining, backward chaining, and total-task instruction.',
        'Choose a strategy based on the student, the task, and which way is easier to teach.',
        'Plan what happens during the steps the student is not learning yet, without doing the student’s work.',
        'Guide the student through the stages of learning a skill: acquisition (learning it), fluency (doing it at pace), and generalization (doing it anywhere).',
      ],
      screens: [
        {
          id: 'm4-goals',
          kind: 'Learn',
          title: 'What you will be able to do',
          lead: 'Choose how the student will learn a sequence of steps, and plan what happens during every step. By the end of this module you will be able to:',
          blocks: [
            { type: 'outcomes' },
            { type: 'callout', tone: 'coral', html: '<strong>Why it matters:</strong> teaching steps in a random order makes a task feel harder than it is, and it is easy to end up doing the steps the student isn’t learning yet.' },
          ],
        },
        {
          id: 'm4-terms',
          kind: 'Learn',
          title: 'Plain-language definitions',
          lead: 'Chaining is built on the task analysis from Module 3.',
          blocks: [
            { type: 'table', head: ['Term', 'What it means'], rows: [
              ['<strong>Chaining</strong>', 'Teaching the steps of a task analysis one link at a time, in order, until the student does the whole task'],
              ['<strong>Forward chaining</strong>', 'Teach the first step first. During the later steps, the student watches you model them. Once the first step is mastered, the student does it and learns the second step, and so on.'],
              ['<strong>Backward chaining</strong>', 'Teach the last step first. The task still happens in order: during the earlier steps, the student watches you model them or watches a coworker do them. Then the student does the last step. Once it is mastered, teach the step before it, and work back toward the beginning.'],
              ['<strong>Total-task instruction</strong>', 'The student does every step, every time, with the least help needed on each step'],
              ['<strong>Mastered step</strong>', 'A step the student does correctly, without help, across several days, and in more than one setting when possible'],
            ] },
          ],
        },
        {
          id: 'm4-forward-backward',
          kind: 'Learn',
          title: 'Forward and backward chaining, side by side',
          lead: 'Luis is learning a new task: restocking a hand towel dispenser. It has five steps.',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Take a pack of towels from the cart',
              'Unlock the dispenser with the key',
              'Load the towels',
              'Close and lock the dispenser',
              'Hang the key back on the cart',
            ] },
            { type: 'table', head: ['', 'Forward chaining', 'Backward chaining'], rows: [
              ['<strong>Teaching starts with</strong>', 'Ben teaches step 1, then models steps 2 to 5 while Luis watches.', 'Step 5. Ben models steps 1 to 4 while Luis watches, then Luis does step 5.'],
              ['<strong>Once that step is mastered</strong>', 'Luis does step 1 and learns step 2.', 'Luis learns step 4, then does step 5.'],
              ['<strong>And so on, until</strong>', 'Luis does all five steps.', 'Luis does all five steps.'],
              ['<strong>A good fit when</strong>', 'The task is new, and the first steps set up everything after them.', 'Finishing matters to the student, so every practice ends with a finished task.'],
            ] },
            { type: 'callout', tone: 'gray', html: 'When you complete the steps not being taught, the student watches. That is modeling, one of the two exceptions from Module 1, not doing the work for them.' },
          ],
        },
        {
          id: 'm4-total-task',
          kind: 'Learn',
          title: 'Total-task instruction',
          lead: 'Sometimes the student does every step, every time, and you teach inside the steps that need it.',
          blocks: [
            { type: 'p', html: 'In Module 3, Luis already did steps 1, 2, 3, 7, and 8 of the room reset on his own. Ben doesn’t chain those. Luis does all nine steps every time he resets a room, and Ben gives help only on steps 4, 5, 6, and 9.' },
            { type: 'cards', items: [
              { title: 'A good fit when', tone: 'yellow', items: ['The student already does many of the steps', 'The task happens often, so there are many chances to practice', 'The steps are short and connected'] },
              { title: 'Watch for', tone: 'coral', items: ['Help on every step, even the ones the student knows', 'A coach who talks the student through the whole task. That is prompting, not total-task teaching.'] },
            ] },
          ],
        },
        {
          id: 'm4-choose',
          kind: 'Learn',
          title: 'Choosing a strategy',
          lead: 'The right strategy depends on the student, the task, and which way will be easier to teach. These questions help.',
          blocks: [
            { type: 'table', head: ['Ask', 'If yes, consider'], rows: [
              ['Is the task new, and do the first steps set up the rest?', 'Forward chaining'],
              ['Does the student do most early steps but stop before finishing?', 'Backward chaining'],
              ['Does finishing the task matter to the student?', 'Backward chaining'],
              ['Is the task done often, and does the student already do many steps?', 'Total-task instruction'],
            ] },
            { type: 'callout', tone: 'coral', html: 'Check every plan: does it keep the student part of every step, doing it, practicing it, or watching you model it? If not, change the plan before you start, with your work experience coordinator.' },
            { type: 'callout', tone: 'dark', html: 'Pick the plan that gives the student the most real practice and the clearest path to fading your help.' },
          ],
        },
        {
          id: 'm4-during',
          kind: 'Learn',
          title: 'What happens during the steps not being taught',
          lead: 'Every plan has steps the student isn’t learning yet. Decide ahead of time what happens during them.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Good options', tone: 'yellow', items: ['The student does the step with as much help as needed', 'You model the step while the student watches', 'A coworker does the step as part of normal work, as agreed with the supervisor'] },
              { title: 'Not an option', tone: 'coral', items: ['You do the step off to the side while the student waits', 'You finish the task after the student leaves', 'You skip steps so the task looks done'] },
            ] },
            { type: 'coach', kind: 'trap', html: 'Ben uses forward chaining with Luis on the dispenser. After step 1, Ben rushes through steps 2 to 5 while Luis looks at his tablet. Luis didn’t see the steps, so that wasn’t modeling. It was Ben doing the work.' },
          ],
        },
        {
          id: 'm4-worked-example',
          kind: 'See it',
          title: 'Worked example: closing the café dish room',
          lead: 'Maya has rotated to the café. Her closing task has seven steps. She does steps 1 to 5 on her own, then stops and looks for Dana.',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Scrape and rack the last dishes',
              'Run the last rack through the machine',
              'Unload and put away the clean dishes',
              'Drain and wipe the machine',
              'Sweep the dish room floor',
              'Wipe the counter and dry the sink',
              'Tell Rosa the dish room is closed',
            ] },
            { type: 'predict', prompt: 'Which strategy would you choose?',
              options: ['Forward chaining, starting again from step 1', 'Backward chaining, starting with step 7', 'Total-task instruction on all seven steps'],
              responses: [
                'Maya already does steps 1 to 5. Starting over reteaches what she knows and leaves her stuck at the end again. See what Dana chose.',
                'That’s what Dana chose. Maya already does the early steps, and teaching the last step first means every shift ends with Maya finishing the job herself.',
                'Defensible, since Maya does most of the steps. But she keeps stopping before the end, so Dana chose a plan that makes finishing the focus. See her reasoning.',
              ] },
            { type: 'list', items: [
              '<strong>Plan:</strong> Maya does steps 1 to 5. Dana models step 6 while Maya watches. Maya does step 7 and tells Rosa herself.',
              '<strong>Next:</strong> once step 7 is mastered, Maya learns step 6.',
              '<strong>Why:</strong> every shift ends with Maya finishing and talking to Rosa directly, which builds her connection with her coworker.',
            ] },
            { type: 'coach', kind: 'tip', html: 'Write the plan on the task analysis, so anyone covering for you teaches the same steps the same way.' },
          ],
        },
        {
          id: 'm4-chain-vs-prompt',
          kind: 'Learn',
          title: 'Chaining is not the prompt hierarchy',
          lead: 'This is the most common mix-up. Keep the two ideas separate.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Chaining answers', tone: 'yellow', items: ['Which steps is the student learning right now?', 'Which steps does the student already do alone?', 'In what order will new steps be added?'] },
              { title: 'Prompts answer', tone: 'gray', items: ['What added help does the student get within one step?', 'How much help, and what kind?', 'How will that help fade?'] },
            ] },
            { type: 'callout', tone: 'dark', html: 'You use prompts inside any chaining plan. Module 5 covers the prompt hierarchy.' },
          ],
        },
        {
          id: 'm4-stages',
          kind: 'Learn',
          title: 'Learn it, speed it up, use it anywhere',
          lead: 'We teach every skill in three stages. Together they lead to the Workplace Standard.',
          blocks: [
            { type: 'table', head: ['Stage', 'The question', 'Toward the Workplace Standard'], rows: [
              ['<strong>Acquisition</strong>', 'Has the student learned the steps?', 'Completion and quality'],
              ['<strong>Fluency</strong>', 'Does the student know the skill but need to do it faster or more smoothly?', 'Pace'],
              ['<strong>Generalization</strong>', 'Can the student do it in a different room, with different people, on a busy day?', 'Independence, on any day'],
            ] },
            { type: 'callout', tone: 'yellow', html: 'If a student isn’t learning a skill, change the teaching plan, not the student. Problem-solve with your work experience coordinator.' },
            { type: 'coach', kind: 'tip', html: 'To build fluency, try a visual support, a short break at a set time, or practice at the real pace for part of a shift. Don’t push for speed before the steps are right.' },
          ],
        },
        {
          id: 'm4-ready',
          kind: 'Learn',
          title: 'Ready to leave on time: a routine the student owns',
          lead: 'Attendance and punctuality is one of the six soft skills in the Workplace Standard. Students use program transportation, so getting to work on time isn’t all on them. Being ready to leave on time is.',
          blocks: [
            { type: 'p', html: 'Before leaving for work, the student completes a short routine:' },
            { type: 'list', ordered: true, items: [
              'Use the restroom.',
              'Clean up their area.',
              'Gather their supports, such as Maya’s phone with her checklist app, or Luis’s speech app and headphones.',
              'Set their alarms.',
            ] },
            { type: 'p', html: 'Teach it like any other task: a task analysis, a chaining strategy, and prompts that fade. A picture sequence or checklist can help, and the clock or an alarm becomes the natural cue.' },
            { type: 'coach', kind: 'trap', html: 'The van is waiting, so Ben grabs Luis’s headphones and speech app for him. Luis is on time, but Ben did step 3. Next time, start the routine earlier so Luis has time to do every step himself.' },
            { type: 'callout', tone: 'gray', html: 'The goal is a student who is responsible for getting ready, not a coach who gets the student ready.' },
          ],
        },
        {
          id: 'm4-compare',
          kind: 'Try it',
          title: 'Compare the coaching responses',
          lead: 'Ben is planning instruction for a new task.',
          activity: { type: 'choice', items: [
            {
              id: 'm4-compare-plan',
              prompt: 'Which approach is stronger?',
              options: [
                'Ben uses forward chaining, because it always works best for new tasks.',
                'Ben looks at the step-by-step assessment, how often the task happens, safety, whether finishing matters to the student, and how his help will fade. Then he chooses.',
              ],
              answer: 1,
              explain: 'There is no single best strategy. The same task may need a different plan for another student or site. Choose from evidence, not habit.',
            },
          ] },
        },
        {
          id: 'm4-pick',
          kind: 'Try it',
          title: 'Practice: choose a chaining strategy',
          lead: 'All of these choices can be defensible. Pick the best fit for each student, then read the reasoning after each answer.',
          activity: { type: 'choice', items: [
            {
              id: 'm4-pick-q1',
              prompt: 'A student at the bakery does the first five of seven steps for packaging cookies, then stops before labeling and stacking the boxes.',
              options: ['Forward chaining', 'Backward chaining', 'Total-task instruction'],
              answer: 1,
              explain: 'The student already does the early steps and stops before the end. Teaching the last step first means every practice ends with a finished, labeled box.',
            },
            {
              id: 'm4-pick-q2',
              prompt: 'A student in the laundry room folds towels many times every shift and already does most of the steps with a little help.',
              options: ['Forward chaining', 'Backward chaining', 'Total-task instruction'],
              answer: 2,
              explain: 'Frequent practice and partial skills fit total-task instruction: the student does every step every time, with the least help needed on each.',
            },
            {
              id: 'm4-pick-q3',
              prompt: 'A student is new to scanning documents in the office. The first steps, logging in and loading the scanner, set up everything that follows.',
              options: ['Forward chaining', 'Backward chaining', 'Total-task instruction'],
              answer: 0,
              explain: 'A new task where the first steps set up the rest fits forward chaining. Model the later steps while the student watches.',
            },
          ] },
        },
        {
          id: 'm4-two-students',
          kind: 'See it',
          title: 'Same skill, two students: learning a new chain',
          lead: 'Both students learn a new task one step at a time. The plan fits each of them.',
          blocks: [
            { type: 'twoStudents',
              maya: 'Maya learns the café closing routine with backward chaining. Her seven steps are on her phone checklist. Dana models step 6 once, and Maya masters the last two steps in about two weeks.',
              luis: 'Luis learns the hand towel dispenser with forward chaining. Each of his five steps has a photo in his picture sequence. Ben models each new step, then hands it back. Luis adds about one step a week.',
              same: 'One new link at a time, joined to steps the student already does. The direction, the step size, and the pace fit the student.' },
          ],
        },
        {
          id: 'm4-dependence',
          kind: 'Apply it',
          title: 'Apply it: chaining or prompt dependence?',
          lead: 'Write your answer and your reason.',
          blocks: [
            { type: 'scenario', html: 'Luis does every step of the room reset, but only after Ben tells him each step out loud. Ben calls this total-task instruction.' },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm4-dependence-why', prompt: 'Is this total-task instruction, prompt dependence, or both? What would you check next?' },
            ],
            model: [
              { type: 'list', items: [
                'It may be both. Luis does every step, which is total-task instruction. But needing Ben’s voice before every step suggests prompt dependence.',
                'Chaining decides which steps are taught. Prompts are added help within a step. Here the prompts were never faded.',
                'Next, check whether Luis can start any step if Ben waits. Then plan to fade the spoken directions toward his picture sequence, using Module 5.',
              ] },
            ],
          },
        },
        {
          id: 'm4-checkpoint',
          kind: 'Checkpoint',
          title: 'Module checkpoint',
          lead: 'Answer each question. Your first answer is saved, and the explanation appears right away. The checkpoint counts for completion, not a score.',
          activity: { type: 'checkpoint', items: [
            {
              id: 'm4-cp-chaining',
              prompt: 'What does a chaining strategy decide?',
              options: ['How much help to give within a step', 'Which steps the student is learning right now, and in what order', 'How fast the student must work', 'Who builds the task analysis'],
              answer: 1,
              explain: 'Chaining decides which steps are taught and in what order. Prompts decide how much help to give within a step.',
            },
            {
              id: 'm4-cp-backward',
              prompt: 'In backward chaining, which step does the student learn first?',
              options: ['The first step', 'The hardest step', 'The last step', 'Every step at once'],
              answer: 2,
              explain: 'Backward chaining starts with the last step, so the student finishes the task every time, then works back toward the beginning.',
            },
            {
              id: 'm4-cp-untaught',
              prompt: 'During a step the student isn’t learning yet, what should happen?',
              options: ['The coach does it off to the side to save time', 'The step is skipped', 'The student waits until the coach finishes', 'The student does it with as much help as needed, or watches the coach model it'],
              answer: 3,
              explain: 'The student stays involved, by doing the step with help or by watching you model it. Doing it while the student waits is doing the work for them.',
            },
            {
              id: 'm4-cp-choose',
              prompt: 'What decides which chaining strategy to use?',
              options: ['The student, the task, and which way is easier to teach', 'The coach’s favorite method', 'Always forward chaining for new students', 'The supervisor’s preference'],
              answer: 0,
              explain: 'The right strategy depends on the student, the task, and which way will be easier to teach.',
            },
            {
              id: 'm4-cp-fluency',
              prompt: 'When should you focus on a student’s pace?',
              options: ['After the student has learned the steps and does them correctly', 'Before the student learns the steps', 'Only on the first day', 'Never'],
              answer: 0,
              explain: 'Pace is the fluency stage. Work on it after the student has learned the skill and does the steps correctly.',
            },
          ] },
        },
        {
          id: 'm4-questions',
          kind: 'Your questions',
          title: 'What questions do you still have?',
          lead: 'Your supervisor reads these and will follow up with you. Write a question, or check the box if you have none right now. One is required to finish the module.',
          activity: { type: 'questions', items: [
            { id: 'm4-questions-q', prompt: 'Your questions about Module 4' },
          ] },
        },
        {
          id: 'm4-job-site',
          kind: 'Job-site action',
          title: 'Job-site action',
          lead: 'Do one of these, then come back and record it. You can finish the module now and record this later.',
          blocks: [
            { type: 'cards', items: [
              { title: 'At your next site visit', tone: 'yellow', items: ['For one task, choose a chaining strategy and write why. Plan what the student and you will each do during every step.'] },
              { title: 'Or, from past practice', tone: 'gray', items: ['Describe a task already taught at your site with chaining or the total-task method: which strategy was used and why, and what the student and the coach each did during every step.'] },
            ] },
          ],
          activity: { type: 'action', id: 'm4-action', prompt: 'Do one: for one task, choose a chaining strategy and write why. Plan what the student and you will each do during every step. Or: describe a task already taught at your site with chaining or the total-task method: which strategy was used and why, and what the student and the coach each did during every step.' },
        },
      ],
    },
    {
      id: 'm5',
      label: 'Module 5',
      title: 'The prompt hierarchy, wait time, and fading',
      time: '35 to 40 minutes',
      learn: 'Use the prompt hierarchy, wait time, and fading so natural cues take over',
      question: 'What will tell the student to act when I’m not there?',
      art: 'promptLadder',
      outcomes: [
        'Tell a natural cue from a prompt.',
        'Use a prompt hierarchy, from natural cues to physical prompts.',
        'Use few words and enough wait time before adding help.',
        'Correct errors respectfully and give specific feedback.',
        'Fade help one feature at a time until natural cues and supports take over.',
      ],
      screens: [
        {
          id: 'm5-goals',
          kind: 'Learn',
          title: 'What you will be able to do',
          lead: 'Help only as much as needed, then reduce help so natural workplace cues guide the work. By the end of this module you will be able to:',
          blocks: [
            { type: 'outcomes' },
            { type: 'callout', tone: 'coral', html: '<strong>Why it matters:</strong> help that comes too often or too fast teaches a student to wait for the coach instead of the job.' },
          ],
        },
        {
          id: 'm5-terms',
          kind: 'Learn',
          title: 'Plain-language definitions',
          lead: 'Start with what is already in the workplace.',
          blocks: [
            { type: 'table', head: ['Term', 'What it means'], rows: [
              ['<strong>Natural cue</strong>', 'Something already in the setting that tells the student it’s time to act, such as an empty bin, a clock, a customer at the counter, or a supervisor’s direction'],
              ['<strong>Prompt</strong>', 'Help added by a coach or a support to make a correct response more likely'],
              ['<strong>Wait time</strong>', 'A planned, quiet pause that gives the student time to notice the cue, think, and begin'],
              ['<strong>Prompt hierarchy</strong>', 'Prompts in order, from least restrictive to most restrictive'],
              ['<strong>Fading</strong>', 'Reducing added help, step by step, as the student responds to natural cues'],
              ['<strong>Prompt dependence</strong>', 'Waiting for the coach’s prompt even when the student has the skill and the natural cue is there'],
            ] },
          ],
        },
        {
          id: 'm5-natural',
          kind: 'Learn',
          title: 'Natural cue or prompt?',
          lead: 'The goal is for natural cues to do the job your prompts are doing now.',
          blocks: [
            { type: 'table', head: ['Situation', 'Natural cue', 'Added prompt'], rows: [
              ['Restocking napkins at the café', 'The napkin holder is empty', 'Ben says, “Check the napkins.”'],
              ['Ending break', 'The clock on the break room wall', 'Ben points to the clock'],
              ['Next step of a room reset', 'The next photo in Luis’s picture sequence', 'Ben points to the spray bottle'],
              ['Facing grocery shelves', 'An empty box on the shelf', 'Ben says, “Take out the empty box.”'],
            ] },
            { type: 'callout', tone: 'dark', html: 'Ask yourself: when I leave, which cue will still be here?' },
          ],
        },
        {
          id: 'm5-hierarchy',
          kind: 'Learn',
          title: 'The prompt hierarchy',
          lead: 'We use eight levels, from least restrictive at the top to most restrictive at the bottom. The goal is to progress toward natural cues.',
          blocks: [
            { type: 'table', head: ['Level', 'What it is', 'Example'], rows: [
              ['<strong>1. Natural cues</strong><br>Least restrictive', 'Something in the setting that tells the student it’s time to act', 'The trash can is full'],
              ['<strong>2. Visual or picture</strong>', 'An object or picture added or changed so it stands out and draws attention', 'Luis’s picture sequence on the cart'],
              ['<strong>3. Proximity or shadowing</strong>', 'Moving closer to the student, or moving an item closer to them. Shadowing means watching from near enough to step in only when needed.', 'Ben stands a few steps from Luis'],
              ['<strong>4. Indirect verbal</strong>', 'An open question that doesn’t say what to do', '“What needs to happen next?”'],
              ['<strong>5. Direct verbal</strong>', 'A statement that tells the student exactly what to do', '“Spray the table.”'],
              ['<strong>6. Gestural</strong>', 'A movement that cues the start, the next step, or the end of a task', 'Ben points to the spray bottle'],
              ['<strong>7. Modeling</strong>', 'The coach or a coworker shows the step done correctly, then hands it back', 'Rosa loads one rack while Maya watches'],
              ['<strong>8. Physical or touch</strong><br>Most restrictive', 'Guiding the student’s movement, from a light tap to hand-over-hand', 'A light touch on the elbow to start moving'],
            ] },
            { type: 'coach', kind: 'tip', html: 'If the student needs physical guidance for safety, use a gentle touch on the arm or elbow.' },
          ],
        },
        {
          id: 'm5-using',
          kind: 'Learn',
          title: 'Using the hierarchy: cue, wait, prompt, fade',
          lead: 'Start with the least help that might work. Add help one level at a time.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Cue:</strong> Make sure the natural cue is there and the student can see it.',
              '<strong>Wait:</strong> Stay quiet and give the student ample wait time. How long varies by student.',
              '<strong>Prompt:</strong> Give the least restrictive prompt that might work. If the student still doesn’t start, move one level, not straight to the bottom.',
              '<strong>Hand it back:</strong> As soon as the student starts, step back.',
              '<strong>Fade:</strong> Next time, try less help first.',
            ] },
            { type: 'callout', tone: 'gray', html: 'For a brand-new step, or a step where an error isn’t safe, you may start with more help, such as modeling, and fade to less help quickly. Agree on the plan with your work experience coordinator.' },
          ],
        },
        {
          id: 'm5-words',
          kind: 'Learn',
          title: 'Few words, more wait time',
          lead: 'Many students do better with less talking and more time.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Say less', tone: 'yellow', items: ['Use one short prompt, such as “Next?”', 'Use the same words each time', 'Don’t explain while the student is working', 'Don’t rely only on words. Some students do better with a picture or a model.'] },
              { title: 'Wait longer', tone: 'gray', items: ['Give ample wait time before adding help. Learn how long this student needs. Counting silently can help.', 'Don’t repeat or rephrase too soon', 'Watch for signs the student is thinking', 'Give extra time to students who use AAC'] },
            ] },
            { type: 'coach', kind: 'trap', html: 'Ben asks Luis, “Okay, what do you need to do now? Remember the spray? Where’s the spray bottle? Can you get it?” That’s four prompts in five seconds. Luis stops to sort through them and doesn’t start.' },
            { type: 'coach', kind: 'say', html: '“Luis, what’s next?” Then wait.' },
          ],
        },
        {
          id: 'm5-worked-example',
          kind: 'See it',
          title: 'Worked example: Ben’s voice or Luis’s pictures?',
          lead: 'See how a coach moves help back toward a support the student controls.',
          blocks: [
            { type: 'scenario', html: 'Luis uses his picture sequence to reset a meeting room. After each step, Ben says the next step out loud, like “Now spray the table,” before Luis looks at his pictures. Luis gets every step right, but only after Ben speaks.' },
            { type: 'predict', prompt: 'What should Ben do on the next room reset?',
              options: ['Keep saying each step, since Luis gets them right', 'After each step, wait quietly. If Luis doesn’t start, ask, “What’s next?”', 'Take away the picture sequence, since Luis doesn’t use it'],
              responses: [
                'Luis is right every time, but he’s learning to wait for Ben’s voice. When Ben leaves, the cue leaves with him. See what Dana suggested.',
                'That’s Dana’s suggestion. The picture sequence is the support that stays. An open question is less restrictive than telling Luis what to do, and it sends him back to his pictures.',
                'Luis hasn’t had the chance to use it, because Ben speaks first. Removing it takes away the support that would let Ben fade. See what Dana suggested.',
              ] },
            { type: 'list', items: [
              '<strong>What Ben’s voice replaced:</strong> the picture sequence. Luis learned to wait for Ben instead of looking at the next photo.',
              '<strong>Next reset:</strong> Ben waits 5 seconds after each step. If Luis doesn’t start, Ben asks, “What’s next?” and waits again.',
              '<strong>Evidence:</strong> Ben records which steps Luis starts on his own and which prompt he used. Prompts should drop across resets.',
            ] },
          ],
        },
        {
          id: 'm5-levels',
          kind: 'Try it',
          title: 'Practice: name the prompt',
          lead: 'Choose the level of the hierarchy that each example shows.',
          activity: { type: 'choice', items: [
            {
              id: 'm5-level-q1',
              prompt: 'Ben asks Maya, “What needs to happen next?”',
              options: ['Natural cue', 'Indirect verbal', 'Direct verbal', 'Gestural'],
              answer: 1,
              explain: 'An open question that doesn’t say what to do is an indirect verbal prompt.',
            },
            {
              id: 'm5-level-q2',
              prompt: 'Dana points to the empty napkin holder.',
              options: ['Natural cue', 'Visual or picture', 'Gestural', 'Modeling'],
              answer: 2,
              explain: 'The empty holder is the natural cue. Dana’s pointing is a gestural prompt that draws attention to it. Next time, Dana waits and lets the empty holder do the work.',
            },
            {
              id: 'm5-level-q3',
              prompt: 'Rosa loads one dish rack while Maya watches, then hands Maya the next rack.',
              options: ['Proximity', 'Direct verbal', 'Modeling', 'Physical'],
              answer: 2,
              explain: 'Showing the step done correctly, then handing it back, is modeling.',
            },
            {
              id: 'm5-level-q4',
              prompt: 'Ben stands a few steps away from Luis and watches, ready to step in only if needed.',
              options: ['Proximity or shadowing', 'Indirect verbal', 'Natural cue', 'Gestural'],
              answer: 0,
              explain: 'Watching from near enough to step in only when needed is shadowing. Moving farther away is one way to fade it.',
            },
            {
              id: 'm5-level-q5',
              prompt: 'Which of these prompts is the least restrictive?',
              options: ['Direct verbal: “Wipe the table.”', 'Modeling the step', 'Visual: a photo of a clean table on the cart', 'Gestural: pointing to the cloth'],
              answer: 2,
              explain: 'A visual or picture prompt is less restrictive than verbal, gestural, or modeling prompts. Only natural cues are less restrictive.',
            },
          ] },
        },
        {
          id: 'm5-errors',
          kind: 'Learn',
          title: 'Respectful error correction',
          lead: 'Errors are information. Correct them in a way that keeps the student in charge of the work.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Decide:</strong> Step in only when the error matters for safety, quality, or learning.',
              '<strong>Show:</strong> Point out the cue or show the step, without blame.',
              '<strong>Retry:</strong> The student does the step again.',
              '<strong>Acknowledge:</strong> Name what the student did right.',
              '<strong>Adjust:</strong> If the same error keeps happening, change the teaching plan.',
            ] },
            { type: 'callout', tone: 'coral', html: 'Don’t fix the error yourself, and don’t restart the whole task.' },
            { type: 'coach', kind: 'tip', html: 'Let the student struggle a little. Resist jumping in, and give them the chance to solve the problem. That is how independence grows.' },
          ],
        },
        {
          id: 'm5-feedback',
          kind: 'Learn',
          title: 'Specific feedback, adult to adult',
          lead: 'Giving feedback is your job. Accepting it is part of the Workplace Standard.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Do', tone: 'yellow', items: ['Name exactly what went well: “All four chairs are pushed in.”', 'Name one thing to change, and how', 'Use the same respect you would give any coworker', 'Now and then, such as after a good shift, celebrate with a high five or fist bump if the student likes that. Not after every step.'] },
              { title: 'Avoid', tone: 'coral', items: ['“Good job” over and over', 'Treats as a reward for finishing a task, like a piece of candy', 'Correcting in front of customers or coworkers when it can wait', 'Hugs as a routine'] },
            ] },
            { type: 'p', html: 'Each time you give feedback calmly and the student uses it, they practice accepting constructive feedback, one of the soft skills in the Workplace Standard. Over time, help the student take feedback from the supervisor too.' },
          ],
        },
        {
          id: 'm5-fading',
          kind: 'Learn',
          title: 'Fade one feature at a time',
          lead: 'Plan fading from the first day. Change one thing, then check how the student does.',
          blocks: [
            { type: 'list', items: [
              'Wait a few seconds longer before prompting',
              'Use fewer words',
              'Move up the hierarchy, for example from direct verbal, to a picture, to the natural cue',
              'Prompt less often',
              'Stand farther away',
              'Shift help to a coworker or supervisor',
              'Let the student control the support, like Luis’s picture sequence',
            ] },
            { type: 'callout', tone: 'yellow', html: '<strong>If performance drops:</strong> ask whether the change was too big, the skill isn’t learned yet, the support isn’t available, or something changed at the site. Going back to more help for a while is not failure.' },
            { type: 'coach', kind: 'tip', html: 'When you step back, keep your eyes on the student, not your phone. You represent the program, and you need to see what the student does without you.' },
          ],
        },
        {
          id: 'm5-path',
          kind: 'Learn',
          title: 'From the first day to independence',
          lead: 'We follow these steps with every placement. Fading is gradual and based on the student’s performance.',
          blocks: [
            { type: 'table', head: ['Step', 'What it looks like'], rows: [
              ['<strong>Start of placement</strong>', 'More support: more frequent prompts and closer supervision'],
              ['<strong>Acquisition</strong>', 'The student learns the steps. If not, change the teaching method with the coordinator.'],
              ['<strong>Fluency</strong>', 'The student builds pace'],
              ['<strong>Generalization</strong>', 'The student does the task with small changes, distractions, or related tasks'],
              ['<strong>Fading</strong>', 'Once the student consistently meets the Workplace Standard, check in less and step farther away, even out of the room'],
              ['<strong>Regular check-ins</strong>', 'You may wait at the front of the site or in the car, and check in less over time'],
              ['<strong>Independence</strong>', 'Decided with the work experience coordinator, who tells the student and the site and keeps checking in'],
            ] },
            { type: 'coach', kind: 'say', html: 'Before you step back: “I’ll be at the front. If you need help, ask Mr. Okafor or come find me.”' },
            { type: 'p', html: '<strong>Then ask:</strong> what does the student do when you’re not there? Do they keep working, or stop and wait? The answer tells you whether to fade further.' },
          ],
        },
        {
          id: 'm5-dependence',
          kind: 'Learn',
          title: 'Signs of prompt dependence',
          lead: 'If you see these, the plan needs a fading step.',
          blocks: [
            { type: 'cards', items: [
              { title: 'What the coach does', tone: 'gray', items: ['Prompts before the student has a chance to respond', 'Repeats the same reminder with no plan to fade it', 'Answers questions or does steps the student can do', 'Keeps prompting just as often as the student improves'] },
              { title: 'What the student does', tone: 'coral', items: ['Watches the coach instead of the work', 'Waits even when the natural cue is clear', 'Works well only with one coach', 'Stops when the coach steps away'] },
            ] },
          ],
        },
        {
          id: 'm5-two-students',
          kind: 'See it',
          title: 'Same skill, two students: fading prompts',
          lead: 'Both students move toward natural cues. They start in different places on the hierarchy.',
          blocks: [
            { type: 'twoStudents',
              maya: 'Maya starts in the middle of the hierarchy. Ben uses indirect verbal prompts like “What’s next on your list?” Then he waits longer, and her checklist app and Carla take over. Ben moves from the end of the aisle to the front of the store.',
              luis: 'Luis starts with more help: modeling and gestures. His picture sequence becomes the support that stays. Ben fades from beside him, to the doorway, to check-ins, and Luis learns to tap “I need help” on his speech app for Mr. Okafor.',
              same: 'Both move toward natural cues. Luis starts with more help and keeps a visual support he controls.' },
          ],
        },
        {
          id: 'm5-plan',
          kind: 'Try it',
          title: 'Practice: write a fading plan',
          lead: 'Use the worked example with Luis and his picture sequence. Your plan answers five questions. Use these sentence starters.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>When will Ben wait, and for how long?</strong> When Luis ___, Ben waits ___ seconds.',
              '<strong>What prompt will Ben use?</strong> If Luis doesn’t start the next step, Ben ___.',
              '<strong>What will Ben record?</strong> Ben records ___.',
              '<strong>For how long?</strong> Ben records it for ___ room resets.',
              '<strong>What is the next fading step?</strong> If Luis ___, Ben fades by ___.',
            ] },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm5-plan-fade', prompt: 'Write the full plan. Use only one fading change, and name what you will record.' },
            ],
            model: [
              { type: 'list', ordered: true, items: [
                'When Luis finishes a step and the next photo is showing, Ben waits 5 seconds.',
                'If Luis doesn’t start the next step, Ben asks, “What’s next?”',
                'Ben records which steps Luis starts on his own and the prompt used for the others.',
                'Ben records it for 5 room resets.',
                'If Luis starts at least 8 of 9 steps on his own, Ben fades by standing in the doorway.',
              ] },
              { type: 'p', html: 'What makes this plan work:' },
              { type: 'list', items: [
                'The natural cue is the picture sequence, not Ben’s voice',
                'The prompt is indirect verbal, which is less restrictive than telling Luis each step',
                'The fading rule is tied to what Ben records',
              ] },
            ],
          },
        },
        {
          id: 'm5-checkpoint',
          kind: 'Checkpoint',
          title: 'Module checkpoint',
          lead: 'Answer each question. Your first answer is saved, and the explanation appears right away. The checkpoint counts for completion, not a score.',
          activity: { type: 'checkpoint', items: [
            {
              id: 'm5-cp-least',
              prompt: 'In the prompt hierarchy, which is the least restrictive?',
              options: ['Natural cues', 'Modeling', 'Direct verbal', 'Visual or picture'],
              answer: 0,
              explain: 'Natural cues are the least restrictive, and the goal is to progress toward them. Physical prompts are the most restrictive.',
            },
            {
              id: 'm5-cp-before',
              prompt: 'What comes before any prompt?',
              options: ['A direct verbal reminder', 'Modeling the step', 'A check-in with the supervisor', 'The natural cue and planned wait time'],
              answer: 3,
              explain: 'Make sure the natural cue is there, then wait. Add a prompt only if the student doesn’t start.',
            },
            {
              id: 'm5-cp-indirect',
              prompt: 'Which is an indirect verbal prompt?',
              options: ['“Spray the table.”', 'Pointing to the spray bottle', '“What needs to happen next?”', 'Showing how to spray one table'],
              answer: 2,
              explain: 'An indirect verbal prompt is an open question that doesn’t say exactly what to do.',
            },
            {
              id: 'm5-cp-error',
              prompt: 'After an error, what should correction give back to the student?',
              options: ['A lecture about the mistake', 'Another chance to do the step correctly', 'A task the coach has fixed', 'A restart of the whole task'],
              answer: 1,
              explain: 'Show the cue without blame, then let the student do the step again.',
            },
            {
              id: 'm5-cp-feedback',
              prompt: 'Which feedback fits how we coach?',
              options: ['“Good job!” after every step', '“All four chairs are pushed in. Next time, check the table for spots.”', 'A piece of candy for a finished task', 'Saying nothing, so the student stays independent'],
              answer: 1,
              explain: 'Specific feedback tells the student what went well and what to change. Don’t hand out treats as a reward for each task.',
            },
            {
              id: 'm5-cp-fade',
              prompt: 'When do you begin to fade support?',
              options: ['When the student consistently meets the Workplace Standard', 'As soon as the student has done the task once', 'When the supervisor asks', 'At the end of the semester'],
              answer: 0,
              explain: 'Plan fading from the first day, and begin once the student consistently meets the standard. Fade gradually, and decide on independence with the work experience coordinator.',
            },
          ] },
        },
        {
          id: 'm5-questions',
          kind: 'Your questions',
          title: 'What questions do you still have?',
          lead: 'Your supervisor reads these and will follow up with you. Write a question, or check the box if you have none right now. One is required to finish the module.',
          activity: { type: 'questions', items: [
            { id: 'm5-questions-q', prompt: 'Your questions about Module 5' },
          ] },
        },
        {
          id: 'm5-job-site',
          kind: 'Job-site action',
          title: 'Job-site action',
          lead: 'Do one of these, then come back and record it. You can finish the module now and record this later.',
          blocks: [
            { type: 'cards', items: [
              { title: 'At your next site visit', tone: 'yellow', items: ['Choose one prompt you give often. Move it toward the natural cue: wait longer, use fewer words, or use a less restrictive level. Notice what the student does.'] },
              { title: 'Or, from past practice', tone: 'gray', items: ['Describe a time you or another coach moved a prompt toward the natural cue: what the prompt was, what changed (more wait time, fewer words, or a less restrictive level), and what the student did.'] },
            ] },
          ],
          activity: { type: 'action', id: 'm5-action', prompt: 'Do one: choose one prompt you give often. Move it toward the natural cue: wait longer, use fewer words, or use a less restrictive level. Notice what the student does. Or: describe a time you or another coach moved a prompt toward the natural cue: what the prompt was, what changed (more wait time, fewer words, or a less restrictive level), and what the student did.' },
        },
      ],
    },
    {
      id: 'm6',
      label: 'Module 6',
      title: 'Workplace communication, AAC, and natural supports',
      time: '25 to 30 minutes',
      learn: 'Support direct communication with supervisors and coworkers',
      question: 'Who is this message for, and who should answer it?',
      art: 'talkDirect',
      outcomes: [
        'Communicate with the student in the student’s preferred mode.',
        'Support direct communication among the student, supervisor, and coworkers.',
        'Teach self-advocacy and social communication as job skills.',
        'Protect AAC as the student’s voice, when applicable.',
        'Build natural supports without shifting the student’s job to a coworker or you.',
      ],
      screens: [
        {
          id: 'm6-goals',
          kind: 'Learn',
          title: 'What you will be able to do',
          lead: 'Support direct, accessible communication at work without becoming the permanent messenger. By the end of this module you will be able to:',
          blocks: [
            { type: 'outcomes' },
            { type: 'callout', tone: 'coral', html: '<strong>Why it matters:</strong> if the coach always carries the message, coworkers never learn to talk with the student, and the student’s job depends on the coach.' },
          ],
        },
        {
          id: 'm6-terms',
          kind: 'Learn',
          title: 'Plain-language definitions',
          lead: 'These terms guide every workplace conversation.',
          blocks: [
            { type: 'table', head: ['Term', 'What it means'], rows: [
              ['<strong>Preferred mode</strong>', 'The way the student chooses to communicate. It may combine speech, AAC, writing, gestures, or signs.'],
              ['<strong>AAC</strong>', 'Augmentative and alternative communication: tools and methods, such as a speech app, a picture board, or a device, that a person uses to communicate'],
              ['<strong>Wait time</strong>', 'A planned, quiet pause that gives the student time to take in a message, think, and respond. How much varies by student.'],
              ['<strong>Self-advocacy</strong>', 'Communicating a choice, question, need, boundary, or request'],
              ['<strong>Social communication</strong>', 'The everyday talk of a workplace: greetings, thanks, small talk at break, and working things out with coworkers'],
              ['<strong>Natural supports</strong>', 'Ordinary workplace help that can continue without the coach'],
            ] },
            { type: 'callout', tone: 'gray', html: 'Self-advocacy and social communication are two of the six soft skills in the Workplace Standard. You teach them the same way you teach any task.' },
          ],
        },
        {
          id: 'm6-principles',
          kind: 'Learn',
          title: 'Four principles for every exchange',
          lead: 'Use these whenever you, the student, and someone at work are talking.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Presume competence', tone: 'yellow', items: ['Assume the student understands and has something to say', 'Give the student time to respond. How much varies by student.'] },
              { title: 'AAC is the student’s voice', tone: 'yellow', items: ['Keep it charged and within the student’s reach', 'Never remove, hide, or speak over it'] },
              { title: 'Ask before interpreting', tone: 'gray', items: ['Ask the student before you explain their message', 'Share only what the student wants shared'] },
              { title: 'Talk to the student, not about them', tone: 'gray', items: ['Face the student, not the coworker', 'Don’t discuss the student in front of them as if they aren’t there'] },
            ] },
            { type: 'coach', kind: 'tip', html: 'When a supervisor talks to you about the student while the student is right there, turn your body toward the student. People follow where you look.' },
          ],
        },
        {
          id: 'm6-routine',
          kind: 'Learn',
          title: 'Pause, check, prepare, connect',
          lead: 'When a workplace question comes to you, or the student looks to you for an answer, use this routine.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Pause:</strong> Don’t answer right away. Give the student time to respond.',
              '<strong>Check:</strong> Does the student need support to communicate, or just more time?',
              '<strong>Prepare:</strong> If needed, offer the student’s script, a saved phrase, a visual, or a quick rehearsal.',
              '<strong>Connect:</strong> The student communicates directly with the coworker or supervisor.',
              '<strong>Review:</strong> Afterward, talk it over with the student and plan less coach involvement next time.',
            ] },
            { type: 'coach', kind: 'say', html: 'To redirect: “Carla is the one who knows. Do you want to ask her?” Then step back.' },
          ],
        },
        {
          id: 'm6-worked-example',
          kind: 'See it',
          title: 'Worked example: a changed stocking order',
          lead: 'Carla changes the usual order for stocking aisle 5 because of a delivery. Maya stops, then looks at Ben.',
          blocks: [
            { type: 'predict', prompt: 'What would you do?',
              options: ['Explain the new order to Maya yourself', 'Wait, then help Maya ask Carla', 'Tell Maya to keep the usual order until Carla notices'],
              responses: [
                'Maya gets the answer fast, but she learns that questions go through Ben. Next time Ben isn’t there, she stops again. See what Dana suggested.',
                'That’s Dana’s suggestion. Carla knows the new order, and Maya builds a habit of asking her lead, which is one of her goals.',
                'That avoids the question and may cause a mistake Carla has to fix. Maya needs a way to ask, not a way around asking.',
              ] },
            { type: 'list', ordered: true, items: [
              '<strong>Pause:</strong> Ben waits and doesn’t explain the new order.',
              '<strong>Check:</strong> Maya still looks unsure after waiting, so she needs a way to ask, not more time.',
              '<strong>Prepare:</strong> Ben points to the question saved in Maya’s checklist app: “Can you show me which shelf comes next?”',
              '<strong>Connect:</strong> Maya asks Carla, who shows her the new order.',
              '<strong>Review:</strong> After the task, Maya adds the delivery-day order to her checklist.',
            ] },
          ],
        },
        {
          id: 'm6-who-answers',
          kind: 'Try it',
          title: 'Practice: who should answer?',
          lead: 'Choose the strongest response for each moment.',
          activity: { type: 'choice', items: [
            {
              id: 'm6-who-q1',
              prompt: 'Mr. Okafor tells Ben, “Have Luis do the break room first today.” Luis is standing next to Ben.',
              options: ['Ben tells Luis, “Break room first.”', 'Ben writes it on Luis’s picture sequence without saying anything', 'Ben turns to Luis and waits, so Mr. Okafor tells Luis directly'],
              answer: 2,
              explain: 'Turning toward Luis and waiting invites Mr. Okafor to speak to Luis himself. Ben stops being the messenger.',
            },
            {
              id: 'm6-who-q2',
              prompt: 'Luis runs out of hand towels on his cart. He looks at Ben.',
              options: ['Ben waits, then points to the “I need more towels” button on Luis’s speech app and to Mr. Okafor', 'Ben gets more towels from the supply room', 'Ben tells Mr. Okafor that Luis needs towels'],
              answer: 0,
              explain: 'Letting a coworker know when supplies run out is one of Luis’s goals. A saved phrase lets him tell Mr. Okafor himself.',
            },
            {
              id: 'm6-who-q3',
              prompt: 'At the café, Rosa asks Ben, “Would Maya want to learn how to work the fry station?”',
              options: ['Ben answers, since he knows what Maya likes', 'Ben says, “Maya’s right here. Ask her.”', 'Ben says he will check and get back to Rosa'],
              answer: 1,
              explain: 'What Maya wants to learn is Maya’s choice. Redirecting to her keeps the conversation between coworkers.',
            },
          ] },
        },
        {
          id: 'm6-aac',
          kind: 'Learn',
          title: 'AAC at work',
          lead: 'A student who uses AAC needs the same direct connection with coworkers as any other worker.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Do', tone: 'yellow', items: ['Keep the device charged, on, and within reach during work', 'With the student and their team, add the words this job needs, such as “Which room is next?” or “I need more towels.”', 'Show coworkers how to wait for the student’s message', 'Encourage coworkers to talk to the student directly'] },
              { title: 'Never', tone: 'coral', items: ['Take the device away, even for a moment, as a consequence', 'Finish the student’s message for them', 'Change the student’s words or settings without the student and their team', 'Treat a slow message as a sign the student doesn’t understand'] },
            ] },
            { type: 'coach', kind: 'trap', html: 'Luis types “tired” on his speech app. Before Luis can add anything, Ben tells Mr. Okafor, “He means he needs a break.” Luis meant his arm was tired from spraying. Ben guessed, and the guess became Luis’s message.' },
          ],
        },
        {
          id: 'm6-teach',
          kind: 'Learn',
          title: 'Teach self-advocacy and social communication like any task',
          lead: 'These are job skills. Explain, model, rehearse, and give feedback, then practice in the real setting.',
          blocks: [
            { type: 'table', head: ['Skill', 'At work it sounds like'], rows: [
              ['<strong>Asking for clarification</strong>', '“Can you show me which shelf comes next?”'],
              ['<strong>Asking for help</strong>', '“I can’t reach the top shelf. Can you help?”'],
              ['<strong>Requesting a break or accommodation</strong>', '“It’s loud here. Can I wear my headphones?”'],
              ['<strong>Reporting something broken</strong>', '“The price gun isn’t working. Is there another one?”'],
              ['<strong>Calling in absent</strong>', '“This is Maya. I’m sick today and won’t be at work. I’ll let you know about tomorrow.”'],
              ['<strong>Responding to feedback</strong>', '“Okay. I’ll fold them smaller next time.”'],
              ['<strong>Everyday social talk</strong>', 'Greeting coworkers, saying thanks, and telling the supervisor when running late'],
            ] },
            { type: 'list', items: [
              '<strong>Keep it short:</strong> short enough for one saved AAC message or one script card.',
              '<strong>Vary the practice:</strong> different people, different wording, and unexpected changes. A skill practiced one way often doesn’t carry over.',
              '<strong>Check it at work:</strong> success in rehearsal doesn’t guarantee success on the job.',
            ] },
          ],
        },
        {
          id: 'm6-requests',
          kind: 'Try it',
          title: 'Practice: write workplace requests',
          lead: 'Imagine a student who uses a picture-based speech app at a custodial job. Write a short request the student could save as one message for each need.',
          activity: {
            type: 'write',
            items: [
              { id: 'm6-req-clarify', prompt: 'Ask a coworker to clarify a task' },
              { id: 'm6-req-break', prompt: 'Request a scheduled break' },
              { id: 'm6-req-help', prompt: 'Ask a coworker for help with something the student can’t do alone' },
            ],
            model: [
              { type: 'list', ordered: true, items: [
                '“Which room is next?” or “Can you show me?”',
                '“It’s 2:00. Break time. Back at 2:15.”',
                '“Can you help me move this table?”',
              ] },
              { type: 'p', html: 'Your wording may differ. Check that each one is short, specific, and directed to a person at work, not to the coach.' },
            ],
          },
        },
        {
          id: 'm6-interpret',
          kind: 'Apply it',
          title: 'Apply it: “What does his message mean?”',
          lead: 'Write what should happen first, and when, if ever, the coach should interpret.',
          blocks: [
            { type: 'scenario', html: 'Luis shows Mr. Okafor a message on his speech app. Mr. Okafor turns to Ben and asks, “What does that mean?” Luis is standing right there.' },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm6-interpret-first', prompt: 'What should Ben do first? When, if ever, should Ben interpret?' },
            ],
            model: [
              { type: 'list', ordered: true, items: [
                'Ben turns toward Luis and gives him time to repeat or add to the message.',
                'If Luis wants help, Ben asks him first: “Do you want me to explain?”',
                'Ben shares only what Luis wants shared, in Luis’s words as much as possible.',
                'Afterward, Ben and Luis think about adding a saved message that makes the meaning clear next time.',
              ] },
            ],
          },
        },
        {
          id: 'm6-natural',
          kind: 'Learn',
          title: 'Natural supports that last',
          lead: 'A natural support is ordinary, can keep going without you, and works for both the student and the workplace.',
          blocks: [
            { type: 'cards', items: [
              { title: 'A natural support', tone: 'yellow', items: ['Rosa shows Maya a new café task, the way she would for any new worker', 'Carla gives Maya feedback directly', 'Mr. Okafor checks Luis’s finished rooms, as he does for all the custodial staff'] },
              { title: 'Not a natural support', tone: 'coral', items: ['A coworker becomes an unpaid job coach without agreeing to it', 'The workplace sends every question to the coach', 'Help that ends the day the coach leaves'] },
            ] },
            { type: 'list', ordered: true, items: [
              '<strong>Ask:</strong> who already does this for other workers?',
              '<strong>Agree:</strong> check with the supervisor and the coworker before anyone takes on a role.',
              '<strong>Show:</strong> briefly show the coworker the student’s support, such as Luis’s picture sequence or saved phrases.',
              '<strong>Step back:</strong> let the coworker and student work it out, and check in later.',
            ] },
            { type: 'coach', kind: 'tip', html: 'On the first day, introduce the student to coworkers, then let them talk. Every conversation you aren’t part of is a support that will last.' },
          ],
        },
        {
          id: 'm6-natural-pick',
          kind: 'Try it',
          title: 'Practice: natural support or not?',
          lead: 'Decide whether each one is a natural support that will last.',
          activity: { type: 'choice', items: [
            {
              id: 'm6-nat-q1',
              prompt: 'Carla adds Maya to the team’s group text for schedule changes, like everyone else in her department.',
              options: ['Natural support', 'Not a natural support'],
              answer: 0,
              explain: 'It’s ordinary, every worker gets it, and it keeps going without the coach.',
            },
            {
              id: 'm6-nat-q2',
              prompt: 'Ben asks a coworker to remind Luis of every step, every shift, after Ben stops coming.',
              options: ['Natural support', 'Not a natural support'],
              answer: 1,
              explain: 'That hands Ben’s prompting to a coworker who didn’t agree to it. Luis’s picture sequence should carry the steps.',
            },
            {
              id: 'm6-nat-q3',
              prompt: 'Rosa and Maya agree that Maya will tell Rosa when the dish room is closed, the same way the other dish workers do.',
              options: ['Natural support', 'Not a natural support'],
              answer: 0,
              explain: 'It’s the café’s normal routine, both agreed, and it connects Maya with her coworker.',
            },
          ] },
        },
        {
          id: 'm6-two-students',
          kind: 'See it',
          title: 'Same skill, two students: asking a coworker',
          lead: 'Both students learn to ask a coworker directly. How they prepare is different.',
          blocks: [
            { type: 'twoStudents',
              maya: 'Maya rehearses one question with Ben before her shift: “Can you show me which shelf comes next?” She asks Carla in her own words. After a few weeks she asks without rehearsing. At the café, she uses the same skill with a new question for Rosa: “Where do the clean cups go?”',
              luis: 'Luis and Ben save phrases on his speech app, like “Which room is next?” and “I need more towels.” Ben shows Mr. Okafor how to wait for the message. Luis practices with Mr. Okafor and two other coworkers.',
              same: 'The question goes to the coworker, not the coach. What changes is how the student prepares and which tool carries the words.' },
          ],
        },
        {
          id: 'm6-checkpoint',
          kind: 'Checkpoint',
          title: 'Module checkpoint',
          lead: 'Answer each question. Your first answer is saved, and the explanation appears right away. The checkpoint counts for completion, not a score.',
          activity: { type: 'checkpoint', items: [
            {
              id: 'm6-cp-aac',
              prompt: 'Whose voice is a student’s AAC?',
              options: ['The student’s', 'The coach’s', 'The family’s', 'Whoever programmed it'],
              answer: 0,
              explain: 'AAC is the student’s voice. Keep it with them, never take it away, and never speak over it.',
            },
            {
              id: 'm6-cp-first',
              prompt: 'A coworker asks you a question that is really for the student. What do you do first?',
              options: ['Answer it to save time', 'Tell the coworker to ask the supervisor', 'Answer, then tell the student what you said', 'Pause and redirect the question to the student'],
              answer: 3,
              explain: 'Pause, check, prepare, connect. The student answers directly, with support only if they need it.',
            },
            {
              id: 'm6-cp-interpret',
              prompt: 'When may you interpret a student’s message for someone else?',
              options: ['Whenever it’s faster', 'Never, under any circumstances', 'When the student wants help, and only what the student wants shared', 'When the coworker asks you to'],
              answer: 2,
              explain: 'Ask the student first. Share only what they want shared, in their words as much as possible.',
            },
            {
              id: 'm6-cp-natural',
              prompt: 'What makes a natural support last?',
              options: ['It’s ordinary, acceptable to the student and workplace, and keeps going without the coach', 'A coworker agrees to prompt every step', 'The coach checks on it every day', 'It costs nothing'],
              answer: 0,
              explain: 'A natural support is the kind of help any worker gets. It doesn’t depend on you being there.',
            },
            {
              id: 'm6-cp-vary',
              prompt: 'Why practice a workplace request with different people and different wording?',
              options: ['To fill time at the start of a shift', 'A skill practiced one way often doesn’t carry over to real work', 'So the student memorizes one script', 'It isn’t needed once the student can say it once'],
              answer: 1,
              explain: 'Varied practice helps the student use the skill with real coworkers on a real day.',
            },
          ] },
        },
        {
          id: 'm6-questions',
          kind: 'Your questions',
          title: 'What questions do you still have?',
          lead: 'Your supervisor reads these and will follow up with you. Write a question, or check the box if you have none right now. One is required to finish the module.',
          activity: { type: 'questions', items: [
            { id: 'm6-questions-q', prompt: 'Your questions about Module 6' },
          ] },
        },
        {
          id: 'm6-job-site',
          kind: 'Job-site action',
          title: 'Job-site action',
          lead: 'Do one of these, then come back and record it. You can finish the module now and record this later.',
          blocks: [
            { type: 'cards', items: [
              { title: 'At your next site visit', tone: 'yellow', items: ['Notice one question that comes to you but belongs to the student. Redirect it, and plan one communication routine the student can use directly with a coworker or supervisor.'] },
              { title: 'Or, from past practice', tone: 'gray', items: ['Describe a time a student communicated directly with a coworker or supervisor: what the student said or showed, what support they used, and what the coach did or didn’t do.'] },
            ] },
          ],
          activity: { type: 'action', id: 'm6-action', prompt: 'Do one: notice one question that comes to you but belongs to the student. Redirect it, and plan one communication routine the student can use directly with a coworker or supervisor. Or: describe a time a student communicated directly with a coworker or supervisor: what the student said or showed, what support they used, and what the coach did or didn’t do.' },
        },
      ],
    },
    {
      id: 'm7',
      label: 'Module 7',
      title: 'Observation, data, and positive problem-solving',
      time: '35 to 40 minutes',
      learn: 'Record what you see and use it to decide what to change',
      question: 'Could someone who wasn’t there understand what happened and what to do next?',
      art: 'promptData',
      outcomes: [
        'Record observable facts without labels, guesses about motive, or judgment.',
        'Use quantitative data (counts) and qualitative data (notes) together, and measure progress against the Workplace Standard.',
        'Document strengths and successful strategies with the same care as concerns.',
        'Treat a difficulty as information and problem-solve it positively.',
        'Compare baseline and trial information to decide whether to keep, revise, replace, or discontinue a support.',
      ],
      screens: [
        {
          id: 'm7-goals',
          kind: 'Learn',
          title: 'What you will be able to do',
          lead: 'Combine numbers and respectful notes to decide what to keep, change, or look into. By the end of this module you will be able to:',
          blocks: [
            { type: 'outcomes' },
            { type: 'callout', tone: 'coral', html: '<strong>Why it matters:</strong> without data, “doing better” is just a feeling, and no one can plan from a feeling.' },
            { type: 'callout', tone: 'yellow', html: '<strong>Both kinds of data matter equally.</strong> The numbers and scores (quantitative data) are helpful. Your notes (qualitative data) give those numbers context and meaning.' },
          ],
        },
        {
          id: 'm7-terms',
          kind: 'Learn',
          title: 'Plain-language definitions',
          lead: 'Good decisions start with good notes.',
          blocks: [
            { type: 'table', head: ['Term', 'What it means'], rows: [
              ['<strong>Observation</strong>', 'What you saw or heard, stated so that anyone who was there would agree'],
              ['<strong>Interpretation</strong>', 'A guess about why something happened, such as “unmotivated” or “frustrated.” Leave it out, or label it clearly as a guess.'],
              ['<strong>Quantitative data</strong>', 'Counts, numbers, and rating scales: prompts, steps done independently, errors, time, how often something happened, or a score on a rubric'],
              ['<strong>Qualitative data</strong>', 'Your notes: observable details that give the numbers context and meaning, such as the setting, what came before and after, the strategy the student used, and what the student said or showed'],
              ['<strong>Baseline and trial</strong>', 'Baseline is where the student starts: the first data you collect on a task, such as in the first days of a new job, or before a new support begins. Trial data shows how the student does after a change. Comparing the two shows whether the change helped.'],
            ] },
            { type: 'callout', tone: 'gray', html: '<strong>Example:</strong> on Luis’s first day, Ben asked him to do the break room reset and recorded which steps he did on his own. That first record is Luis’s baseline. The same day, Ben started teaching the steps Luis couldn’t do yet, and kept recording. Every later record is compared with the baseline.' },
          ],
        },
        {
          id: 'm7-two-kinds',
          kind: 'Learn',
          title: 'Two kinds of data, equally important',
          lead: 'Quantitative data shows what changed. Qualitative data explains how and why, and gives the numbers meaning. You need both.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Quantitative data (counts and scores)', tone: 'yellow', items: ['Number and level of prompts', 'Scores on a rating scale, such as your class’s data form', 'Steps done independently', 'Errors, or quality checks met', 'Time to start and time to finish', 'How often something happened, or how long it lasted', 'Safety steps followed'] },
              { title: 'Qualitative data (notes)', tone: 'gray', items: ['The natural cue the student noticed', 'The strategy the student chose', 'What happened just before a success or a difficulty', 'What the student said, selected, or showed', 'How the student recovered or asked for help', 'Feedback from the workplace, as an event: “Carla said the shelf was ready.”'] },
            ] },
            { type: 'coach', kind: 'tip', html: 'Counts alone can mislead. Five prompts on a day with a new delivery means something different from five prompts on a quiet day. Write the note that explains the number.' },
          ],
        },
        {
          id: 'm7-labels',
          kind: 'Learn',
          title: 'From label to observation',
          lead: 'Replace a label with what you saw, the setting, and what happened next.',
          blocks: [
            { type: 'table', head: ['Label', 'Observable note'], rows: [
              ['“Maya was careless.”', 'Two price tags faced the wrong way. Maya fixed both after checking the photo on her checklist app.'],
              ['“Luis had a great attitude.”', 'Luis greeted two coworkers on his speech app and asked Mr. Okafor, “Which room is next?”'],
              ['“Luis refused to work.”', 'Luis left the break room after he heard the floor scrubber start in the hallway, and came back when it stopped.'],
              ['“Good day.”', 'Maya stocked 8 of 10 sections with one gesture prompt.'],
              ['“Maya was helpful.”', 'A customer asked Maya where the rice was. Maya walked the customer to aisle 7, pointed to the shelf, and went back to stocking aisle 5.'],
              ['“Luis worked hard.”', 'Luis finished all nine steps of the break room reset with one gesture prompt. Then he tapped “What’s next?” on his speech app and showed Mr. Okafor.'],
              ['“Maya was rude to a customer.”', 'A customer asked Maya where the pasta was. Maya said, “Not my aisle,” and kept stocking.'],
              ['“Luis was off task.”', 'Luis stopped wiping after table 3 and watched a coworker vacuum for about two minutes. He went back to wiping after he looked at his picture sequence.'],
              ['“Maya was slow today.”', 'Maya stocked aisle 5 in 34 minutes. Carla expects it to be completed in about 25. A delivery cart blocked the aisle for 6 of those minutes.'],
              ['“Luis was confused.”', 'Luis stood at the conference room door for about a minute, then tapped “Which room is next?” on his speech app.'],
              ['“Maya was unprofessional.”', 'Maya read personal texts on her phone twice while stocking, for about a minute each time.'],
            ] },
            { type: 'coach', kind: 'tip', html: 'It’s easy to remember to write down problems. Write down what went well with the same detail. Strengths show what to keep doing and what the student is ready for next.' },
            { type: 'callout', tone: 'coral', html: 'A label hides what really happened: the setting, the support, and how the student responded. Without that, the team can’t tell what to teach or change, and it can’t help the student move toward independence.' },
          ],
        },
        {
          id: 'm7-observable',
          kind: 'Try it',
          title: 'Practice: observation or interpretation?',
          lead: 'Decide whether each note is an observation or an interpretation.',
          activity: { type: 'choice', items: [
            {
              id: 'm7-obs-q1',
              prompt: '“Luis was frustrated during the room reset.”',
              options: ['Observation', 'Interpretation'],
              answer: 1,
              explain: '“Frustrated” is a guess about how Luis felt. Write what he did and said instead, such as “Luis tapped ‘stop’ and pushed the cart away.”',
            },
            {
              id: 'm7-obs-q2',
              prompt: '“Luis tapped ‘I need more towels’ on his speech app and showed Mr. Okafor, without a prompt.”',
              options: ['Observation', 'Interpretation'],
              answer: 0,
              explain: 'Anyone watching would agree on what happened. It also records a strength: Luis told a coworker himself.',
            },
            {
              id: 'm7-obs-q3',
              prompt: '“Maya didn’t want to help the customer.”',
              options: ['Observation', 'Interpretation'],
              answer: 1,
              explain: 'What Maya wanted is a guess. Write what happened instead: “A customer asked Maya for help. Maya looked at the floor and kept stocking.”',
            },
            {
              id: 'm7-obs-q4',
              prompt: '“Maya stocked 4 of 6 sections before her break at 10:30.”',
              options: ['Observation', 'Interpretation'],
              answer: 0,
              explain: 'It’s a count with a time, and anyone could check it.',
            },
          ] },
        },
        {
          id: 'm7-strength-concern',
          kind: 'See it',
          title: 'Strength notes and concern notes',
          lead: 'Write strengths with the same care as concerns. Both tell you what to do next.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Strength note', tone: 'yellow', items: ['“Maya checked her checklist app, found a mislabeled price tag, told Carla without a prompt, and went back to stocking after a customer asked her for help.”'] },
              { title: 'Concern note', tone: 'coral', items: ['“During the 20-minute break room reset, Luis left the room twice after he heard the floor scrubber start in the hallway. He came back after about two minutes each time and finished the last two tables with one gesture prompt.”'] },
            ] },
            { type: 'list', items: [
              'The strength note shows a strategy that works and how Maya recovered from an interruption.',
              'The concern note gives the setting, how often, the support, and the recovery, without guessing at a motive.',
              'Together with the numbers, both notes explain what changed and whether a decision is needed.',
            ] },
          ],
        },
        {
          id: 'm7-five-parts',
          kind: 'Learn',
          title: 'A useful note has five parts',
          lead: 'Write notes another coach could act on tomorrow.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Context:</strong> the task, time, setting, and natural cue',
              '<strong>Response:</strong> what the student did',
              '<strong>Support:</strong> the prompt or support used, and when',
              '<strong>Result:</strong> completion, quality, pace, and safety',
              '<strong>Next decision:</strong> continue, teach, accommodate, fade, consult, or collect more information',
            ] },
            { type: 'scenario', html: '“During the 30-minute aisle 5 stocking task on Tuesday morning, Maya stocked 8 of 10 sections using her checklist app. She needed one gesture prompt to restart after a customer interruption. Labels faced out in 7 sections. Next: keep the checklist, wait longer before the gesture, and count how often she restarts on her own.”' },
          ],
        },
        {
          id: 'm7-standard',
          kind: 'Learn',
          title: 'Measure against the Workplace Standard',
          lead: 'Your notes are the evidence for how close the student is to the Workplace Standard.',
          blocks: [
            { type: 'table', head: ['Part of the standard', 'What to record'], rows: [
              ['<strong>Completion</strong>', 'Steps or sections finished, and whether the whole task was done'],
              ['<strong>Quality and safety</strong>', 'Errors, quality checks met, and safety steps followed'],
              ['<strong>Pace</strong>', 'Time to finish, compared with what the workplace expects'],
              ['<strong>Independence</strong>', 'Steps started on their own, and the number and level of prompts'],
              ['<strong>Soft skills</strong>', 'Observable events: arrived on time, asked Carla for help, used feedback on the next try'],
            ] },
            { type: 'callout', tone: 'yellow', html: 'Accuracy before speed. Record quality from the start, and start tracking pace once the steps are right.' },
            { type: 'coach', kind: 'tip', html: 'When it’s time to score the student on your class’s data form, your notes are the evidence behind each score. Write them as if you’ll need to explain the score, because you might.' },
          ],
        },
        {
          id: 'm7-forms',
          kind: 'Learn',
          title: 'Our program’s data forms',
          lead: 'Your notes feed the data form your class uses. Your supervisor will show you which one is yours and where to find it.',
          blocks: [
            { type: 'table', head: ['Class', 'Form', 'How often'], rows: [
              ['<strong>Most classes</strong>', 'Employment Skills Rubric (a Google Form). Sign in with your district account to open it.', 'Once a week. It summarizes the student’s overall performance across all the days worked.'],
              ['<strong>Project Life</strong>', 'Job Report Task Scoring Detail and Employment Skills Scoring Rubric', 'Daily scores and notes, averaged across the week for a final score'],
            ] },
            { type: 'list', items: [
              '<strong>Job Report Task Scoring Detail:</strong> a score from 0 to 10 for each task, from not attempting the task to meeting the employer’s standard with no support. The scores follow the same path as Module 3: starts the task, completes it, meets quality, meets pace, works independently.',
              '<strong>Employment Skills Scoring Rubric:</strong> a score from 0 to 10 for each of the six soft skills in the Workplace Standard.',
            ] },
            { type: 'coach', kind: 'tip', html: 'A weekly score is only as good as your daily notes. Write notes every day the student works, so the score reflects the whole week, not just the last day you remember.' },
          ],
        },
        {
          id: 'm7-scoring',
          kind: 'Learn',
          title: 'Scoring consistently, and what a score means',
          lead: 'A score is only useful if it means the same thing every time, no matter who gives it.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Be consistent', tone: 'yellow', items: ['Base the score on what you saw and wrote down, using the rubric’s descriptions', 'Score the same way for every student, every time', 'Compare each student with the Workplace Standard, not with other students, even students doing the same job'] },
              { title: 'A low score is information', tone: 'gray', items: ['It isn’t a bad thing or a judgment of the student', 'It shows where the student needs more support, and what to teach next', 'Scores rise as the student learns. A low score on a new task is expected.', 'Don’t raise a score to be kind. It hides what the student needs.'] },
            ] },
            { type: 'coach', kind: 'trap', html: 'Ben scores Luis high on the room reset because Luis worked so hard, even though Luis still needed prompts on four steps. The score says Luis is nearly independent, so no one plans teaching for those four steps.' },
          ],
        },
        {
          id: 'm7-records',
          kind: 'Learn',
          title: 'Notes other people will read',
          lead: 'Supervisors, coordinators, the student, and the family may all read what you write.',
          blocks: [
            { type: 'list', items: [
              '<strong>Write it as if the student is reading it,</strong> because they may be.',
              '<strong>Leave out</strong> diagnoses, guesses about motive, and private details about the workplace or other workers.',
              '<strong>Write it the same day,</strong> while the details are clear.',
              '<strong>Keep it where the program says,</strong> and share it only with people on the student’s team.',
            ] },
            { type: 'callout', tone: 'gray', html: 'In this course, use initials or fictional examples only.' },
          ],
        },
        {
          id: 'm7-rewrite',
          kind: 'Try it',
          title: 'Practice: rewrite judgments as observations',
          lead: 'Rewrite each note using the five parts. Invent reasonable details where you need them, and use initials only.',
          activity: {
            type: 'write',
            items: [
              { id: 'm7-rw-lazy', prompt: '“She was lazy during folding.”' },
              { id: 'm7-rw-great', prompt: '“He did great today.”' },
              { id: 'm7-rw-meltdown', prompt: '“They had a meltdown at lunch.”' },
            ],
            model: [
              { type: 'list', ordered: true, items: [
                '“During 30 minutes of towel folding, K. folded 12 towels, then stopped and sat for 5 minutes. After one verbal check-in, K. folded 6 more. Next: ask K. about the task length and try a planned break.”',
                '“R. stocked 4 shelves with labels facing out and asked the supervisor for the next task without a prompt. Next: begin fading the coach check-in.”',
                '“When the lunch line got loud, L. covered both ears and left. L. came back after 4 minutes in the hallway. Next: ask L. what would help, and review the plan with the team.”',
              ] },
              { type: 'p', html: 'Check yours: no label or motive remains, and each note ends with a next decision.' },
            ],
          },
        },
        {
          id: 'm7-problem-solving',
          kind: 'See it',
          title: 'Worked example: positive problem-solving',
          lead: 'A difficulty is information about the setting, communication, a skill, or access. Treat Luis’s concern note that way.',
          blocks: [
            { type: 'predict', prompt: 'Luis left the break room twice after he heard the floor scrubber start. What would you do first?',
              options: ['Tell Luis that leaving the room isn’t allowed', 'Describe what happened and look for a pattern', 'Take Luis off the break room'],
              responses: [
                'That treats the event as a rule problem before anyone knows why it happened, and Luis may leave again. See what Dana did.',
                'That’s what Dana did. A clear description and a pattern point to the barrier, and the barrier points to the support.',
                'That removes Luis from real work and doesn’t teach him what to do when it’s loud. See what Dana did instead.',
              ] },
            { type: 'table', head: ['Step', 'What Dana and Luis did'], rows: [
              ['<strong>Describe</strong>', 'Dana wrote the concern note: when, where, how often, the support, and how Luis recovered.'],
              ['<strong>Check</strong>', 'It happened only on Tuesdays and Thursdays at about 10:15, when the scrubber runs. Dana asked Luis. He tapped “Loud” on his speech app and covered his ears. His headphones were in his bag.'],
              ['<strong>Support</strong>', 'Luis chose to put on his headphones before he starts the break room on those days. He and Dana saved “Too loud. Break please.” on his speech app for Mr. Okafor.'],
              ['<strong>Review</strong>', 'Over the next four resets, Luis left the room once, after he told Mr. Okafor he needed a break, and he finished every reset.'],
            ] },
            { type: 'callout', tone: 'coral', html: 'Follow the student’s individualized plan and the program’s procedures. Don’t invent consequences, and don’t make compliance the only goal.' },
          ],
        },
        {
          id: 'm7-trial-data',
          kind: 'See it',
          title: 'Reading baseline and trial data',
          lead: 'Maya loses her place in aisle 5 when customers interrupt. She chose to try a shelf map in her checklist app, where she checks off each section. Carla expects the aisle to be completed in about 25 minutes.',
          blocks: [
            { type: 'table', head: ['Day', 'Phase', 'Verbal prompts', 'Minutes', 'Sections with labels facing out'], rows: [
              ['1', 'Baseline', '6', '28', '8 of 10'],
              ['2', 'Baseline', '7', '30', '9 of 10'],
              ['3', 'Baseline', '6', '29', '8 of 10'],
              ['4', 'Trial', '5', '32', '10 of 10'],
              ['5', 'Trial', '4', '31', '10 of 10'],
              ['6', 'Trial', '3', '30', '10 of 10'],
              ['7', 'Trial', '2', '28', '10 of 10'],
              ['8', 'Trial', '2', '27', '10 of 10'],
            ] },
            { type: 'list', items: [
              '<strong>Prompts:</strong> 6 or 7 at baseline, falling to 2 during the trial.',
              '<strong>Quality:</strong> every section met the standard during the trial.',
              '<strong>Pace:</strong> slower at first while she learned the map, then back to baseline and improving. Still above Carla’s 25 minutes.',
              '<strong>Maya’s feedback:</strong> “When a customer asks me something, I can find my spot again on the map.”',
            ] },
          ],
        },
        {
          id: 'm7-decide',
          kind: 'Learn',
          title: 'Deciding about an accommodation',
          lead: 'Maya’s shelf map is an accommodation. It changes how she does the task, not the standard she meets. Data is how the team decides whether to keep it.',
          blocks: [
            { type: 'p', html: 'In Module 2 you learned the support trial loop: identify the barrier, explore options, let the student choose, try the support, collect data, and decide. The baseline and trial data on the last screen is the <strong>Collect</strong> step. This screen is the <strong>Decide</strong> step.' },
            { type: 'p', html: 'Compare baseline and trial data, and include the student’s view and safety. Then choose one of four decisions:' },
            { type: 'table', head: ['Decision', 'When the evidence shows'], rows: [
              ['<strong>Keep</strong>', 'Performance improved or held, quality and safety are met, and the student wants to continue'],
              ['<strong>Revise</strong>', 'Some improvement, but part of the support isn’t working, such as where it is, its size, or its timing'],
              ['<strong>Replace</strong>', 'No improvement, or the student doesn’t want it, and another option fits the barrier'],
              ['<strong>Discontinue</strong>', 'The barrier is gone, the skill is independent, or the support creates a new problem'],
            ] },
          ],
        },
        {
          id: 'm7-apply',
          kind: 'Apply it',
          title: 'Apply it: decide about Maya’s shelf map',
          lead: 'Use the data from the screen before last. Write your decision and your reasons.',
          blocks: [
            { type: 'scenario', html: 'Prompts dropped from about 6 to 2. Quality met the standard every day of the trial. Time rose at first and is now 27 minutes, against Carla’s 25. Maya says the map helps her find her spot again after she helps a customer.' },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm7-apply-decision', prompt: 'Keep, revise, replace, or discontinue? What will you watch next?' },
            ],
            model: [
              { type: 'list', items: [
                '<strong>Keep the shelf map.</strong> Prompts dropped, quality met the standard, and Maya’s feedback is positive.',
                '<strong>Watch pace.</strong> Time is falling as the routine gets familiar. If it stalls above 25 minutes, revise the map’s layout with Maya.',
                '<strong>Watch quality and safety</strong> to be sure both hold as prompts fade.',
                '<strong>Plan the next fade:</strong> wait longer before the remaining two prompts, and count how often Maya restarts on her own.',
              ] },
            ],
          },
        },
        {
          id: 'm7-two-students',
          kind: 'See it',
          title: 'Same skill, two students: collecting data',
          lead: 'Both students’ progress is measured against the Workplace Standard. What you record, and how often, fits the student.',
          blocks: [
            { type: 'twoStudents',
              maya: 'Maya is close to the standard, so Ben does a quick accuracy and time check once a week: sections stocked, labels facing out, and minutes. Maya checks her own sections against the shelf map, and Ben compares his count with hers.',
              luis: 'Luis is still learning several steps, so Ben records the prompt level for each step of the room reset, every time. The record shows which steps are ready to fade and which still need teaching.',
              same: 'Data drives the next decision for both. How much you record, and how often, depends on how close the student is to the standard.' },
          ],
        },
        {
          id: 'm7-checkpoint',
          kind: 'Checkpoint',
          title: 'Module checkpoint',
          lead: 'Answer each question. Your first answer is saved, and the explanation appears right away. The checkpoint counts for completion, not a score.',
          activity: { type: 'checkpoint', items: [
            {
              id: 'm7-cp-observable',
              prompt: 'Which note is an observation?',
              options: ['“He was lazy today.”', '“He wiped 6 of 8 tables before break, with two gesture prompts.”', '“She seemed upset about the schedule.”', '“She had a good attitude.”'],
              answer: 1,
              explain: 'It says what happened, with counts and the support used. Anyone who was there would agree.',
            },
            {
              id: 'm7-cp-counts',
              prompt: 'What can quantitative data (counts) miss?',
              options: ['The setting, the student’s feedback, and how a success or difficulty happened', 'How many prompts were used', 'How long the task took', 'How many errors there were'],
              answer: 0,
              explain: 'Quantitative data shows what changed. Qualitative data, your notes, explains how and why and gives the numbers meaning.',
            },
            {
              id: 'm7-cp-strengths',
              prompt: 'Why record strengths as carefully as concerns?',
              options: ['Strengths show which strategies work and how the student recovers, which guides the plan', 'To make the student feel good', 'So the report is longer', 'Strengths don’t need to be recorded'],
              answer: 0,
              explain: 'A strength note tells you what to keep doing, and it gives a fair picture of the student.',
            },
            {
              id: 'm7-cp-parts',
              prompt: 'Which list has the five parts of a useful note?',
              options: ['Who, what, when, where, why', 'Strengths, concerns, goals, plan, signature', 'Task, time, prompts, errors, mood', 'Context, response, support, result, next decision'],
              answer: 3,
              explain: 'Context, response, support, result, and next decision. Another coach could act on that note tomorrow.',
            },
            {
              id: 'm7-cp-problem',
              prompt: 'A student leaves the work area several times. What comes first in positive problem-solving?',
              options: ['A consequence, so it doesn’t happen again', 'Remove the student from the task', 'Describe what happened and look for a pattern', 'Ask the supervisor to change the student’s schedule'],
              answer: 2,
              explain: 'Describe, check, support, review. Start with an observable description and look for what the difficulty is telling you.',
            },
            {
              id: 'm7-cp-score',
              prompt: 'A student scores low on a task they started last week. Your notes show they skip the same two steps each time. What does this tell you?',
              options: ['The student isn’t trying', 'Which steps to teach next, and where the student needs more support', 'The placement isn’t working', 'You should score higher next time to encourage them'],
              answer: 1,
              explain: 'The score shows the task isn’t there yet. The notes show why: the same two steps. Teach those steps next. A low score early on isn’t a bad thing, and it should rise as the student learns.',
            },
            {
              id: 'm7-cp-decision',
              prompt: 'What should a support decision compare?',
              options: ['The coach’s impression before and after', 'The cost of the support', 'Baseline and trial performance, plus the student’s feedback, quality, and safety', 'What worked for another student'],
              answer: 2,
              explain: 'Compare baseline and trial, and include the student’s view, quality, and safety. Then keep, revise, replace, or discontinue.',
            },
          ] },
        },
        {
          id: 'm7-questions',
          kind: 'Your questions',
          title: 'What questions do you still have?',
          lead: 'Your supervisor reads these and will follow up with you. Write a question, or check the box if you have none right now. One is required to finish the module.',
          activity: { type: 'questions', items: [
            { id: 'm7-questions-q', prompt: 'Your questions about Module 7' },
          ] },
        },
        {
          id: 'm7-job-site',
          kind: 'Job-site action',
          title: 'Job-site action',
          lead: 'Do one of these, then come back and record it. You can finish the module now and record this later.',
          blocks: [
            { type: 'cards', items: [
              { title: 'At your next site visit', tone: 'yellow', items: ['Write one strength note and one concern note using only observable facts and the five parts. Use initials only.'] },
              { title: 'Or, from past practice', tone: 'gray', items: ['Find a note you or another coach wrote that used a label, such as “good day” or “refused.” Rewrite it with the five parts. Use initials only.'] },
            ] },
          ],
          activity: { type: 'action', id: 'm7-action', prompt: 'Do one: write one strength note and one concern note using only observable facts and the five parts. Or: find a note you or another coach wrote that used a label, such as “good day” or “refused,” and rewrite it with the five parts. Use initials only.' },
        },
      ],
    },
    {
      id: 'm8',
      label: 'Module 8',
      title: 'Safety, workplace judgment, partnership, and dignity of risk',
      time: '30 to 35 minutes',
      learn: 'Respond to risk with sound judgment while respecting dignity of risk',
      question: 'Is this a real danger, or a chance to learn?',
      art: 'safetyCheck',
      outcomes: [
        'Tell apart a situation with no safety concern, a teachable error, an emerging hazard, and imminent serious harm.',
        'Use the least intrusive action that keeps everyone safe.',
        'Protect the student’s choices, voice, and dignity while responding to risk.',
        'Check that a workplace support doesn’t create a new safety problem.',
        'Know when to stop a task, follow site procedures, document, and tell the team.',
      ],
      screens: [
        {
          id: 'm8-goals',
          kind: 'Learn',
          title: 'What you will be able to do',
          lead: 'Match your response to the real risk while protecting choice, learning, and respectful partnership. By the end of this module you will be able to:',
          blocks: [
            { type: 'outcomes' },
            { type: 'callout', tone: 'coral', html: '<strong>Why it matters:</strong> removing every risk also removes the chance to learn and the right to choose. Missing a real danger can cause serious harm. Good judgment tells the two apart.' },
          ],
        },
        {
          id: 'm8-terms',
          kind: 'Learn',
          title: 'Plain-language definitions',
          lead: 'These terms help you decide how quickly and how strongly to act.',
          blocks: [
            { type: 'table', head: ['Term', 'What it means'], rows: [
              ['<strong>Dignity of risk</strong>', 'Every person’s right to make choices, take reasonable risks, and learn from ordinary mistakes'],
              ['<strong>No safety concern</strong>', 'No risk at all, such as a slower pace, a different way of doing a step, or a choice you wouldn’t make. Most of a shift looks like this.'],
              ['<strong>Teachable error</strong>', 'A mistake with no danger, such as an item on the wrong shelf'],
              ['<strong>Emerging hazard</strong>', 'A condition that could cause harm if it continues, such as a cart stacked too high'],
              ['<strong>Imminent serious harm</strong>', 'Real danger right now, such as a hand reaching into a running machine'],
              ['<strong>Least intrusive action</strong>', 'The smallest step that keeps everyone safe and leaves the student in charge of as much as possible'],
            ] },
          ],
        },
        {
          id: 'm8-levels',
          kind: 'Learn',
          title: 'Is it a safety issue?',
          lead: 'Many tasks carry no real risk. When something catches your eye, first decide which of these it is. That decides how quickly and how strongly you act.',
          blocks: [
            { type: 'table', head: ['Situation', 'Example', 'Coach response'], rows: [
              ['<strong>No safety concern</strong>', 'Maya stocks more slowly than her coworkers. Her work is accurate.', 'Not a safety issue. If pace falls short of the Workplace Standard, that’s teaching, from Modules 4 and 5.'],
              ['<strong>Teachable error</strong>', 'Maya puts two cans on the wrong shelf.', 'Wait for her to notice. Then use respectful error correction from Module 5.'],
              ['<strong>Emerging hazard</strong>', 'Luis stacks boxes on his cart so the top box hangs over the edge. The cart hasn’t moved.', 'Pause the task, name the risk, and coach Luis to fix it.'],
              ['<strong>Imminent serious harm</strong>', 'At the café, Maya reaches into the dish machine while it’s running.', 'Act immediately. Then follow the site’s emergency procedure.'],
            ] },
            { type: 'coach', kind: 'tip', html: 'Most of what you see on a shift is no safety concern at all, or a teachable error. If you treat everything as an emergency, the student learns that every mistake is dangerous, and that you’ll always step in.' },
          ],
        },
        {
          id: 'm8-framework',
          kind: 'Learn',
          title: 'Five questions for a safety decision',
          lead: 'Work through these in order. In an emergency, act first and think it through afterward.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>What is happening right now?</strong> Say it as an observable fact, as in Module 7.',
              '<strong>How serious is the possible harm, and how soon could it happen?</strong>',
              '<strong>Can the student notice the cue and respond,</strong> with wait time or a planned prompt?',
              '<strong>What is the least intrusive action</strong> that keeps everyone safe?',
              '<strong>Once everyone is safe,</strong> what teaching, support, or change to the setting is needed?',
            ] },
            { type: 'callout', tone: 'dark', html: 'The answer to question 2 sets your speed. The answer to question 3 tells you whether the student can solve it.' },
          ],
        },
        {
          id: 'm8-dignity',
          kind: 'Learn',
          title: 'What dignity of risk means',
          lead: 'Respect for choice and protection from serious harm work together.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Dignity of risk means', tone: 'yellow', items: ['The student makes informed choices about their work', 'Ordinary mistakes are chances to learn', 'A slower or different choice isn’t automatically a problem', 'The student helps decide how to reduce risk'] },
              { title: 'It doesn’t mean', tone: 'coral', items: ['Ignoring real danger', 'Skipping required safety procedures', 'Leaving the student without the information to choose', 'Letting a hazard grow so the student “learns”'] },
            ] },
            { type: 'coach', kind: 'say', html: '“It’s your choice. Here’s what might happen with each option.”' },
          ],
        },
        {
          id: 'm8-worked-example',
          kind: 'See it',
          title: 'Worked example: Luis’s cart load',
          lead: 'Luis has loaded his supply cart. The top box hangs over the edge. He is about to push the cart into the hallway.',
          blocks: [
            { type: 'predict', prompt: 'What would you do?',
              options: ['Restack the cart yourself', 'Let the box fall, so Luis learns', 'Ask Luis to stop, then ask what he notices about the load'],
              responses: [
                'The cart is safe, but Luis didn’t notice the problem or fix it, and he’ll stack it the same way tomorrow. See what Ben did.',
                'Letting a hazard grow isn’t dignity of risk. A falling box could hurt Luis or someone in the hallway. See what Ben did instead.',
                'That’s what Ben did. Stopping the cart controls the hazard, and the question keeps Luis in charge of solving it.',
              ] },
            { type: 'table', head: ['Step', 'What Ben did'], rows: [
              ['<strong>Fact</strong>', 'The top box hangs over the edge of the cart.'],
              ['<strong>Level</strong>', 'Emerging hazard. No harm yet, but the box could fall if the cart moves.'],
              ['<strong>Least intrusive action</strong>', 'Ben says, “Luis, wait.” Then he waits.'],
              ['<strong>Student fix</strong>', 'Ben asks, “What do you notice about the boxes?” Luis looks, then moves the top box to the bottom shelf.'],
              ['<strong>Teach</strong>', 'Ben and Luis add a photo of a safe load to Luis’s picture sequence: “Check the cart.”'],
              ['<strong>Coordinate</strong>', 'Ben tells Mr. Okafor about the new step, so he knows what Luis is checking.'],
            ] },
          ],
        },
        {
          id: 'm8-classify',
          kind: 'Try it',
          title: 'Practice: is it a safety issue?',
          lead: 'Choose the best description of each situation. Read the response after each answer.',
          activity: { type: 'choice', items: [
            {
              id: 'm8-level-q1',
              prompt: 'Luis restocks the soap before the hand towels, the reverse of the order in his picture sequence. Both get done correctly, and the order doesn’t matter to Mr. Okafor.',
              options: ['No safety concern', 'Teachable error', 'Emerging hazard', 'Imminent serious harm'],
              answer: 0,
              explain: 'There’s no danger and no error. Luis’s way works, so let it be. Not everything needs a response.',
            },
            {
              id: 'm8-level-q2',
              prompt: 'Luis sprays cleaner on a break room table right next to an open box of donuts.',
              options: ['No safety concern', 'Teachable error', 'Emerging hazard', 'Imminent serious harm'],
              answer: 2,
              explain: 'Spray on food could make someone sick if it continues. Pause the spraying, name the concern, and teach the site’s rule, such as moving food first. Add that step to the task analysis.',
            },
            {
              id: 'm8-level-q3',
              prompt: 'A coworker is backing a floor scrubber toward Luis. Luis has his headphones on and doesn’t hear it.',
              options: ['No safety concern', 'Teachable error', 'Emerging hazard', 'Imminent serious harm'],
              answer: 3,
              explain: 'Act immediately: get the coworker’s and Luis’s attention. Afterward, explain what happened in a way Luis understands, ask his view, and check his headphones plan with Mr. Okafor.',
            },
            {
              id: 'm8-level-q4',
              prompt: 'Maya puts the clean cups on the wrong shelf at the café.',
              options: ['No safety concern', 'Teachable error', 'Emerging hazard', 'Imminent serious harm'],
              answer: 1,
              explain: 'No danger. Wait for Maya to notice the shelf label. If she doesn’t, point to it, and let her move the cups herself.',
            },
          ] },
        },
        {
          id: 'm8-after',
          kind: 'Learn',
          title: 'After the immediate issue: scan, stabilize, teach, coordinate',
          lead: 'Safety isn’t finished when the danger stops.',
          blocks: [
            { type: 'list', ordered: true, items: [
              '<strong>Scan:</strong> Notice hazards and the student’s cues early, before they grow.',
              '<strong>Stabilize:</strong> Use the least intrusive action that controls the risk.',
              '<strong>Teach:</strong> Explain what happened in a way the student understands. Ask for the student’s view. Add teaching or a support so it doesn’t happen again.',
              '<strong>Coordinate:</strong> Document what’s required and tell the right people through the program’s channels.',
            ] },
            { type: 'callout', tone: 'coral', html: 'Incident reports, injuries, and mandated reporting follow the program’s written procedures.' },
          ],
        },
        {
          id: 'm8-support-safety',
          kind: 'Learn',
          title: 'Supports need a safety check too',
          lead: 'A support that removes one barrier can create a new risk. Check before you start a trial.',
          blocks: [
            { type: 'table', head: ['Support', 'What it helps with', 'Safety check'], rows: [
              ['Luis’s headphones', 'Noise from the floor scrubber', 'Must not block alarms, a coworker’s warning, or Mr. Okafor’s directions'],
              ['Maya’s phone checklist', 'Remembering the steps', 'Phones may not be allowed near food or on the sales floor'],
              ['A visual boundary, such as tape on the floor', 'Staying focused at one station', 'Must not block exits, walkways, or customers'],
              ['A jig or fixture', 'Folding or measuring accurately', 'Must fit the task and have any approval the workplace requires'],
            ] },
            { type: 'callout', tone: 'gray', html: 'Ask the workplace before you introduce any support, and include the student in solving any conflict.' },
          ],
        },
        {
          id: 'm8-phone',
          kind: 'Apply it',
          title: 'Apply it: a support the workplace doesn’t allow',
          lead: 'Write how the team should handle it.',
          blocks: [
            { type: 'scenario', html: 'Maya’s checklist app helps her remember the steps for closing the café. Rosa tells Ben that phones aren’t allowed in the food prep area.' },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm8-phone-team', prompt: 'What should the team confirm, and how does Maya stay part of the decision?' },
            ],
            model: [
              { type: 'list', ordered: true, items: [
                'Confirm the rule and the reason for it with the café supervisor.',
                'Ask Maya what the checklist helps her with, and which other options she would try.',
                'Try an option the café allows, such as a laminated checklist posted by the sink, during real closing shifts.',
                'Compare Maya’s performance and her feedback, then keep, revise, or replace it.',
              ] },
            ],
          },
        },
        {
          id: 'm8-professional',
          kind: 'Learn',
          title: 'Professional judgment on the job',
          lead: 'You represent the program at every site. These expectations protect the student and the partnership with the workplace.',
          blocks: [
            { type: 'cards', items: [
              { title: 'Privacy', tone: 'yellow', items: ['Student information is protected by FERPA. Share it only with the student’s team.', 'Don’t discuss a student’s disability or records with coworkers. The student decides what to share about themselves.', 'Talk about the student’s work, not their personal life.'] },
              { title: 'Phones and records', tone: 'gray', items: ['Keep personal phone use to a minimum, and keep your eyes on the student', 'If something ends up on your personal phone, transfer it and delete it'] },
              { title: 'Professional boundaries', tone: 'coral', items: ['With the student: on the job site, your role is to coach. Build trust through respect, consistency, and follow-through, not through small talk, entertaining, or being their friend. Be warm, and be direct and firm when the situation calls for it.', 'Outside work: follow the program’s guidelines on texting, social media, and contact with students.', 'With the family: share information through the program’s usual channels, and send questions about the student’s plan to the team.', 'With the workplace: you are a guest. Keep conversations professional, and leave personal opinions about the site, its staff, or other workers out of them.'] },
            ] },
            { type: 'coach', kind: 'say', html: 'When a student starts chatting mid-task: “Tell me about it at break. What’s next on your list?”' },
            { type: 'callout', tone: 'yellow', html: '<strong>When a student is absent:</strong> every student needs a plan for who tells the work site. Ideally, the student does, as a practiced work skill. If the student can’t, it’s the job coach’s responsibility. Tell the work site directly, which is best, or go through the work experience coordinator if it would mean using your personal phone.' },
            { type: 'coach', kind: 'tip', html: 'Follow the site’s rules the way any worker would: sign in, wear what the job requires, and take your concerns to the supervisor, not to coworkers.' },
          ],
        },
        {
          id: 'm8-procedures',
          kind: 'Try it',
          title: 'Your program’s procedures',
          lead: 'Find out where each of these is kept, or who to ask. You need these answers before you coach on your own.',
          blocks: [
            { type: 'list', items: [
              'Emergency and injury response at each of your sites',
              'Incident reporting and mandated reporting',
              'Physical guidance and practices the program doesn’t allow',
              'Individualized behavior or crisis plans for your students',
              'Each student’s absence plan: who tells the work site, and how',
              'Who to contact when a concern comes up',
              'Professional boundaries: contact with students and families outside work, personal phone numbers, and social media',
            ] },
          ],
          activity: {
            type: 'write',
            items: [
              { id: 'm8-procedures-where', prompt: 'For each procedure, write where it’s kept or who to ask. Write “ask my supervisor” for any you don’t know yet.' },
            ],
            model: [
              { type: 'p', html: 'Your answers will be specific to your program and sites. Check that you have a place or a person for every procedure. Bring any “ask my supervisor” items to your supervisor this week. Your supervisor reads these answers.' },
            ],
          },
        },
        {
          id: 'm8-two-students',
          kind: 'See it',
          title: 'Same skill, two students: a reasonable risk',
          lead: 'Both students take on a real risk with a plan. The size of the step fits the student.',
          blocks: [
            { type: 'twoStudents',
              maya: 'Maya wants to carry a full bus tub to the dish room. Dana tells her what could happen and lets her choose. Maya carries it with two hands on a clear path, then decides to make two trips when the tub is heavy. It’s her call.',
              luis: 'Luis needs a step stool to reach the top shelf of the supply closet. Ben adds a stool check to his picture sequence: open, lock, climb, step down. Ben stands close the first few times, then moves to the doorway. Luis checks the stool himself.',
              same: 'Both students take a reasonable risk with information and a plan. Neither coach removes the risk, and neither ignores it.' },
          ],
        },
        {
          id: 'm8-checkpoint',
          kind: 'Checkpoint',
          title: 'Module checkpoint',
          lead: 'Answer each question. Your first answer is saved, and the explanation appears right away. The checkpoint counts for completion, not a score.',
          activity: { type: 'checkpoint', items: [
            {
              id: 'm8-cp-strength',
              prompt: 'What decides how quickly and strongly you respond to a risk?',
              options: ['How nervous the coach feels', 'What the coworkers think', 'Whether the student has made this mistake before', 'How serious and how soon the harm could be, and whether the student can notice and respond'],
              answer: 3,
              explain: 'Severity and timing set your speed. Whether the student can notice the cue tells you whether they can solve it.',
            },
            {
              id: 'm8-cp-now',
              prompt: 'When must you step in immediately?',
              options: ['When there is real danger of serious harm right now', 'When the student works more slowly than coworkers', 'When the student makes any mistake', 'When the student makes a choice you wouldn’t make'],
              answer: 0,
              explain: 'Act right away when serious harm is imminent, and follow the site’s emergency procedure.',
            },
            {
              id: 'm8-cp-ordinary',
              prompt: 'Which of these is not an emergency?',
              options: ['A student choosing to make two trips instead of one', 'A hand reaching into a running dish machine', 'A floor scrubber backing toward a student who can’t hear it', 'A box about to fall from a moving cart'],
              answer: 0,
              explain: 'A different choice isn’t a safety concern. Dignity of risk means respecting it.',
            },
            {
              id: 'm8-cp-after',
              prompt: 'After everyone is safe, what comes next?',
              options: ['Move on and don’t mention it', 'Take the task away from the student', 'Explain what happened in a way the student understands, ask their view, document as required, and adjust the plan together', 'Tell the coworkers what the student did wrong'],
              answer: 2,
              explain: 'Scan, stabilize, teach, coordinate. The student helps decide what changes.',
            },
            {
              id: 'm8-cp-support',
              prompt: 'Before trying Luis’s headphones in a noisy area, what should you check?',
              options: ['That they match his uniform', 'That he can still hear alarms, warnings, and directions', 'That coworkers like them', 'Nothing, since they reduce noise'],
              answer: 1,
              explain: 'A support can create a new risk. Check it with the workplace before the trial.',
            },
          ] },
        },
        {
          id: 'm8-questions',
          kind: 'Your questions',
          title: 'What questions do you still have?',
          lead: 'Your supervisor reads these and will follow up with you. Write a question, or check the box if you have none right now. One is required to finish the module.',
          activity: { type: 'questions', items: [
            { id: 'm8-questions-q', prompt: 'Your questions about Module 8' },
          ] },
        },
        {
          id: 'm8-job-site',
          kind: 'Job-site action',
          title: 'Job-site action',
          lead: 'Do one of these, then come back and record it. You can finish the module now and record this later.',
          blocks: [
            { type: 'cards', items: [
              { title: 'At your next site visit', tone: 'yellow', items: ['Confirm one emergency procedure at the site, and teach or check one safety step the student controls, such as checking a cart load or a step stool.'] },
              { title: 'Or, from past practice', tone: 'gray', items: ['Describe a time you or another coach responded to a safety concern: the level of risk, the action taken, and how the student was involved afterward.'] },
            ] },
          ],
          activity: { type: 'action', id: 'm8-action', prompt: 'Do one: confirm one emergency procedure at the site, and teach or check one safety step the student controls, such as checking a cart load or a step stool. Or: describe a time you or another coach responded to a safety concern: the level of risk, the action taken, and how the student was involved afterward.' },
        },
      ],
    },
    {
      id: 'cap',
      label: 'Capstone',
      title: 'Plan, coach, observe, and revise',
      time: '35 to 45 minutes',
      learn: 'Put it all together in one coaching plan for one student',
      question: 'Will my plan build the student’s independence while meeting the Workplace Standard?',
      art: 'capstonePath',
      outcomes: [
        'Build one complete coaching plan for one student, using the whole course.',
        'Start from the student’s goal and perspective, and describe barriers without labels.',
        'Connect the task analysis, teaching, prompting, fading, supports, data, and safety in one plan.',
        'Name one practice to begin, one to reduce, and one question for a supervisor: the workplace supervisor, your work experience coordinator, or the student’s classroom teacher.',
      ],
      screens: [
        {
          id: 'cap-goals',
          kind: 'Learn',
          title: 'How the capstone works',
          lead: 'You’ll build one coaching plan for one student, one part at a time. By the end you will be able to:',
          blocks: [
            { type: 'outcomes' },
            { type: 'p', html: '<strong>How it works:</strong>' },
            { type: 'list', items: [
              'Read the case on the next screen. You can come back to it any time.',
              'Each part asks for one or two pieces of the plan. Write your answer, then compare it with a model.',
              'The model is one strong answer, not the only one. Yours can be worded differently and still be strong.',
              'If yours is missing an idea, the model tells you which module to revisit.',
            ] },
            { type: 'callout', tone: 'coral', html: '<strong>Why it matters:</strong> this is where you plan for the day the student no longer needs you.' },
          ],
        },
        {
          id: 'cap-case',
          kind: 'See it',
          title: 'The case: Avery at a clothing store',
          lead: 'Use this case for every part of the capstone.',
          blocks: [
            { type: 'scenario', html: 'Avery, 18, wants to work in retail after graduation. At a clothing store, Avery is learning to put the sales floor back in order, which stores call recovery: refolding stacks, rehanging clothes, and returning items to the right section and size, in six sections. Ms. Patel is the floor supervisor.' },
            { type: 'list', items: [
              'Avery finishes the first two sections without help.',
              'After a customer or coworker interrupts, Avery loses track of the section and looks at the coach.',
              'Avery waits for the coach to say “Next section” before starting each new one.',
              'Avery says, “When it’s loud I forget where I was.”',
              'The store expects neat, correctly sized stacks, a steady pace, clear aisles, and safe use of the step stool.',
            ] },
          ],
        },
        {
          id: 'cap-part1',
          kind: 'Try it',
          title: 'Part 1: Goal and barrier',
          lead: 'Start with the student, not the task.',
          activity: {
            type: 'write',
            items: [
              { id: 'cap-goal', prompt: 'State Avery’s goal and Avery’s own view of what makes the work hard.' },
              { id: 'cap-barrier', prompt: 'Describe the barrier in observable terms. Don’t use a label or a diagnosis as the explanation.' },
            ],
            model: [
              { type: 'list', items: [
                '<strong>Goal:</strong> Avery wants a retail job and wants to put the sales floor back in order with fewer reminders from the coach.',
                '<strong>Avery’s view:</strong> noise makes it hard to remember where to restart.',
                '<strong>Barrier:</strong> after an interruption, Avery looks at the coach and doesn’t start the next section until the coach says “Next section.”',
              ] },
              { type: 'p', html: 'Missing an idea? Revisit Module 2 for the student’s view, and Module 7 for observable language.' },
            ],
          },
        },
        {
          id: 'cap-part2',
          kind: 'Try it',
          title: 'Part 2: Task analysis and the Workplace Standard',
          lead: 'Break the task down and name what the store expects.',
          activity: {
            type: 'write',
            items: [
              { id: 'cap-ta', prompt: 'List the major parts of putting the sales floor back in order. Name one step that needs smaller steps of its own.' },
              { id: 'cap-standard', prompt: 'What is the Workplace Standard for this task? What will you do before teaching begins?' },
            ],
            model: [
              { type: 'list', items: [
                '<strong>Major parts:</strong> get the cart, go to the first section, straighten each section, check the work, put supplies away.',
                '<strong>Smaller steps:</strong> using the step stool safely: open, lock, check footing, climb, face the shelf, step down, close, put away.',
                '<strong>Workplace Standard:</strong> stacks neat and correctly sized, aisles clear, the pace Ms. Patel expects, and the step stool used safely and put away.',
                '<strong>Before teaching:</strong> check the steps with Ms. Patel and the work experience coordinator, walk through them with Avery, and collect baseline data.',
              ] },
              { type: 'p', html: 'Missing an idea? Revisit Module 3.' },
            ],
          },
        },
        {
          id: 'cap-part3',
          kind: 'Try it',
          title: 'Part 3: Chaining, cues, and fading',
          lead: 'Plan how Avery will learn, and how your help will fade.',
          activity: {
            type: 'write',
            items: [
              { id: 'cap-chain', prompt: 'Choose a chaining strategy and explain why.' },
              { id: 'cap-fade', prompt: 'Name the natural cues, your wait time, the first prompt you’ll use, and your fading plan.' },
            ],
            model: [
              { type: 'list', items: [
                '<strong>Strategy:</strong> total-task instruction. Avery already does the first two sections and walks the whole floor every shift.',
                '<strong>Natural cues:</strong> the next section’s sign, messy stacks, and the finished sections behind Avery.',
                '<strong>Wait and prompt:</strong> after an interruption, give Avery ample wait time. Learn how long Avery needs. If Avery doesn’t start, point to the section sign or ask, “What’s next?” before saying the section out loud.',
                '<strong>Fading:</strong> once Avery restarts on their own after most interruptions, stand farther away. Then move to check-ins.',
              ] },
              { type: 'p', html: 'Missing an idea? Revisit Module 4 for chaining and Module 5 for cues, wait time, and fading.' },
            ],
          },
        },
        {
          id: 'cap-part4',
          kind: 'Try it',
          title: 'Part 4: A support trial',
          lead: 'Use the support trial loop from Module 2.',
          activity: {
            type: 'write',
            items: [
              { id: 'cap-explore', prompt: 'Name the barrier and at least two supports to explore.' },
              { id: 'cap-trial', prompt: 'How does Avery choose? How will you try the support during real work, and what will you collect?' },
            ],
            model: [
              { type: 'list', items: [
                '<strong>Identify:</strong> noise and interruptions make it hard to find the next section.',
                '<strong>Explore:</strong> a section card with a clip Avery moves to mark the place, headphones the store allows, or working the floor at a quieter time.',
                '<strong>Choose:</strong> Avery tries holding each one, hears what each might help with, and chooses the section card with a clip.',
                '<strong>Try and collect:</strong> use it during normal shifts. Record restarts, prompts, stack quality, time, and Avery’s feedback.',
                '<strong>Decide:</strong> keep, revise, replace, or discontinue.',
              ] },
              { type: 'p', html: 'Missing an idea? Revisit Module 2.' },
            ],
          },
        },
        {
          id: 'cap-part5',
          kind: 'Try it',
          title: 'Part 5: Data and safety',
          lead: 'Plan what you’ll record and where the real safety lines are.',
          activity: {
            type: 'write',
            items: [
              { id: 'cap-data', prompt: 'What quantitative data and what qualitative data will you collect?' },
              { id: 'cap-safety', prompt: 'Where does dignity of risk apply? Name any real safety line and what you’d do.' },
            ],
            model: [
              { type: 'list', items: [
                '<strong>Quantitative:</strong> restarts on Avery’s own, the number and level of prompts, stack errors, minutes to finish, and Workplace Standard checks met.',
                '<strong>Qualitative:</strong> what happened before Avery lost track, the cue Avery noticed, the strategy Avery used, and what Avery said about how it went.',
                '<strong>Dignity of risk:</strong> slower work isn’t a safety concern, and Avery can make and fix ordinary folding mistakes.',
                '<strong>Safety line:</strong> an unlocked step stool or a blocked aisle gets fixed right away. Then explain what happened and ask Avery’s view.',
              ] },
              { type: 'p', html: 'Missing an idea? Revisit Module 7 for data and Module 8 for safety.' },
            ],
          },
        },
        {
          id: 'cap-revise',
          kind: 'Learn',
          title: 'Revision check',
          lead: 'Test your whole plan with these questions. Go back and revise any part that is missing.',
          blocks: [
            { type: 'list', items: [
              'Does the plan start with Avery’s goal and Avery’s view?',
              'Could another coach follow the task analysis and the teaching plan tomorrow?',
              'Will natural cues take over as your prompts fade?',
              'Does the support trial include both performance data and Avery’s feedback?',
              'Are the safety lines specific, and tied to the store’s procedures?',
            ] },
          ],
        },
        {
          id: 'cap-two-students',
          kind: 'See it',
          title: 'Same skill, two students: where Maya and Luis are now',
          lead: 'You’ve followed both students through the course. Here’s what all of that planning built.',
          blocks: [
            { type: 'twoStudents',
              maya: 'Maya closes the café dish room on her own, asks Rosa when something changes, and uses a checklist posted by the sink. Ben checks in at the end of her shift. Carla and Rosa give her feedback directly.',
              luis: 'Luis resets rooms with his picture sequence, checks his cart and his step stool, and tells Mr. Okafor when he needs towels or a break, using his speech app. Ben checks in from the front of the building.',
              same: 'Both students do real work closer to the Workplace Standard, with workplace supports that will stay after the coach steps back. The path and the pace were different.' },
          ],
        },
        {
          id: 'cap-reflection',
          kind: 'Try it',
          title: 'Final reflection',
          lead: 'Think back to how you coached before this course. Then write three short answers.',
          activity: {
            type: 'write',
            items: [
              { id: 'cap-begin', prompt: 'One practice you will begin' },
              { id: 'cap-reduce', prompt: 'One practice you will reduce or stop' },
              { id: 'cap-ask', prompt: 'One question to bring to a supervisor: the workplace supervisor, your work experience coordinator, or the student’s classroom teacher' },
            ],
            model: [
              { type: 'list', items: [
                '<strong>Begin:</strong> “Before I prompt, I’ll check that the natural cue is there and give the student ample wait time.”',
                '<strong>Reduce:</strong> “I’ll stop answering questions coworkers ask me about the student. I’ll redirect them to the student.”',
                '<strong>Ask:</strong> “Can you observe me during a room reset and tell me where I could fade?”',
              ] },
              { type: 'p', html: 'Yours will be about your own students and sites. Your supervisor reads your reflection and will follow up with observation and coaching.' },
            ],
          },
        },
        {
          id: 'cap-reference',
          kind: 'Keep it handy',
          title: 'Your job coach reference sheet',
          lead: 'The course on one page. Print it, or save it as a PDF, and keep it where you’ll see it before a shift.',
          blocks: [
            { type: 'printSheet',
              title: 'Job coach do’s and don’ts',
              intro: 'The big goal: a student doing a real job to the Workplace Standard, as independently as possible, with you needed less and less.',
              columns: [
                { title: 'Do', tone: 'yellow', items: [
                  '<strong>Coach, then step back.</strong> The student is the worker. You’re there to teach.',
                  '<strong>Let the natural cue work first,</strong> and give ample wait time before you prompt.',
                  '<strong>Use the least help that works,</strong> then fade it.',
                  '<strong>Show, don’t just tell.</strong> Model, point, and use visuals, not only words.',
                  '<strong>Teach the student to ask the supervisor and coworkers directly.</strong>',
                  '<strong>Let the student choose and try supports,</strong> then decide with data and their feedback.',
                  '<strong>Write observable notes every day,</strong> strengths as well as concerns.',
                  '<strong>Celebrate progress like an adult:</strong> specific praise, and now and then a high five or fist bump.',
                  '<strong>Have an absence plan:</strong> the student tells the work site, or you do.',
                  '<strong>Bring concerns to the work experience coordinator.</strong> You’re part of a team.',
                ] },
                { title: 'Don’t', tone: 'coral', items: [
                  '<strong>Don’t do the work for the student,</strong> even when you’re short on time.',
                  '<strong>Don’t repeat or rephrase too soon.</strong> Silence is thinking time.',
                  '<strong>Don’t answer for the student</strong> when a coworker asks them something.',
                  '<strong>Don’t be the entertainment.</strong> Build trust through respect and consistency, and be firm when you need to be.',
                  '<strong>Don’t use labels</strong> like “lazy” or “refused” in your notes. Write what you saw.',
                  '<strong>Don’t raise a score to be kind,</strong> or compare students with each other.',
                  '<strong>Don’t treat every mistake as an emergency.</strong> Step in right away only for real danger.',
                  '<strong>Don’t share student information</strong> outside the team.',
                  '<strong>Don’t use treats as a reward for each task.</strong> A drink or snack after a shift, as part of the workplace routine, is different.',
                  '<strong>Don’t go it alone.</strong> Ask for support when you need it. Setbacks are information, not failure.',
                ] },
              ],
              closing: 'Every student is different. Different students need different approaches, so fit your coaching to the student in front of you.' },
          ],
        },
        {
          id: 'cap-questions',
          kind: 'Your questions',
          title: 'What questions do you still have?',
          lead: 'Your supervisor reads these and will follow up with you. Write a question, or check the box if you have none right now. One is required to finish the capstone.',
          activity: { type: 'questions', items: [
            { id: 'cap-questions-q', prompt: 'Your questions about the capstone or the course' },
          ] },
        },
        {
          id: 'cap-evaluation',
          kind: 'Course evaluation',
          title: 'Tell us about the course',
          lead: 'A few quick questions to help us improve the course. Your supervisor sees your answers.',
          activity: { type: 'survey', items: [
            { id: 'cap-eval-useful', prompt: 'How useful was this course for your work as a job coach?', options: ['1', '2', '3', '4', '5'], low: 'Not useful', high: 'Very useful' },
            { id: 'cap-eval-clear', prompt: 'How clear were the explanations and examples?', options: ['1', '2', '3', '4', '5'], low: 'Not clear', high: 'Very clear' },
            { id: 'cap-eval-ready', prompt: 'How prepared do you feel to use what you learned at your job site?', options: ['1', '2', '3', '4', '5'], low: 'Not prepared', high: 'Very prepared' },
            { id: 'cap-eval-helped', prompt: 'What helped you most?', optional: true },
            { id: 'cap-eval-change', prompt: 'What should we change or add?', optional: true },
          ] },
        },
        {
          id: 'cap-job-site',
          kind: 'Job-site action',
          title: 'Job-site action',
          lead: 'Do one of these, then come back and record it. You can finish the capstone now and record this later.',
          blocks: [
            { type: 'cards', items: [
              { title: 'At your site', tone: 'yellow', items: ['Choose one student and one task. With your work experience coordinator, write or update that student’s plan using the five parts of the capstone: goal and barrier; task analysis and the Workplace Standard; chaining, cues, and fading; a support trial; and data and safety. Use initials only.'] },
              { title: 'Or, from past practice', tone: 'gray', items: ['Choose one plan already in use at your site. Check it with the revision questions, and note one part you would change. Use initials only.'] },
            ] },
          ],
          activity: { type: 'action', id: 'cap-action', prompt: 'Do one: choose one student and one task, and with your work experience coordinator, write or update that student’s plan using the five parts of the capstone: goal and barrier; task analysis and the Workplace Standard; chaining, cues, and fading; a support trial; and data and safety. Or: check a plan already in use at your site with the revision questions, and note one part you would change. Use initials only.' },
        },
      ],
    },
  ],
};

// Supervisor observation form: the job coach competencies this course teaches.
const RUBRIC = {
  competencies: [
    'Role and boundaries',
    'Student voice and dignity',
    'Task analysis and instruction',
    'Prompt selection and response time',
    'Fading and natural supports',
    'Workplace communication',
    'Positive support and problem-solving',
    'Data and documentation',
    'Safety and judgment',
    'Collaboration and reflection',
  ],
  levels: ['Knows', 'Applies with support', 'Demonstrates independently'],
};
