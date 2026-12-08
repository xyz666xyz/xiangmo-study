window.STUDY_DATA = {
  "subjects": [
    {
      "id": "physics-final",
      "name": "大学基础物理学（下）·期末冲刺",
      "nameEn": "University Fundamental Physics — Final Review",
      "description": "依据振动与波动光学、电磁学、量子物理三份复习分析整理的双语题库。共10章、47题，保留每题原始来源身份；公式采用纯文本Unicode，可离线加载。",
      "accent": "#5aab95",
      "icon": "∿",
      "chapters": [
        {
          "id": "shm-energy-superposition",
          "title": "简谐振动、能量与叠加",
          "titleEn": "Simple Harmonic Motion, Energy and Superposition",
          "summary": "从初始条件确定振幅与初相，联系位移、速度、加速度和能量，并处理同频叠加与拍。",
          "summaryEn": "Determine amplitude and phase from initial conditions, connect displacement, velocity, acceleration and energy, and handle superposition and beats.",
          "keyPoints": [
            {
              "id": "kp-shm-kinematics",
              "title": "简谐运动方程与三个状态量",
              "titleEn": "SHM Equation and State Variables",
              "formula": "x=Acos(ωt+φ₀)，v=−Aωsin(ωt+φ₀)，a=−ω²x；ω=2π/T",
              "explanation": "位移必须从平衡位置量起。速度比位移超前π/2，加速度与位移反相；平衡位置速率最大而加速度为零，端点则相反。弹簧振子有ω=√(k/m)，小角单摆才有ω=√(g/l)。",
              "explanationEn": "Displacement is measured from equilibrium. Velocity leads displacement by π/2 and acceleration is opposite to displacement. Speed is maximal at equilibrium, while acceleration magnitude is maximal at the endpoints.",
              "mistake": "不要只由x₀确定初相；还必须用v₀的符号选象限。大摆角单摆不能直接套小角周期公式。"
            },
            {
              "id": "kp-shm-initial-phase",
              "title": "初始条件与旋转矢量",
              "titleEn": "Initial Conditions and Rotating Vectors",
              "formula": "A=√[x₀²+(v₀/ω)²]；φ₀=atan2(−v₀/ω,x₀)；t=Δθ/ω",
              "explanation": "旋转矢量长度是A，以ω逆时针旋转，其x投影给位移。由cosφ₀=x₀/A和sinφ₀=−v₀/(Aω)共同定象限，最后把相位按2π归一化。",
              "explanationEn": "A phasor of length A rotates counterclockwise at angular speed ω, and its x projection is the displacement. Use both cosine and sine conditions to fix the phase quadrant, then reduce modulo 2π.",
              "mistake": "仅用tanφ₀会丢失象限；旋转矢量匀速转动不表示投影点匀速运动，等位移段不一定耗时相同。"
            },
            {
              "id": "kp-shm-energy",
              "title": "理想振子的能量",
              "titleEn": "Energy of an Ideal Oscillator",
              "formula": "E=½kA²；Ep=½kx²；Ek=E−Ep；|v|=ω√(A²−x²)；平均Ek=平均Ep=E/2",
              "explanation": "无阻尼且没有持续外力做功时总机械能守恒。动能和势能均以2ω变化、周期为T/2，但二者之和保持不变。",
              "explanationEn": "For an undamped ideal oscillator, total mechanical energy is conserved. Kinetic and potential energies each vary with period T/2, while their sum remains constant.",
              "mistake": "动能没有正负，速度有正负；只给位置不能判断速度方向，也不要把动能周期误写成T。"
            },
            {
              "id": "kp-shm-superposition",
              "title": "同频叠加与拍",
              "titleEn": "Superposition and Beats",
              "formula": "A=√(A₁²+A₂²+2A₁A₂cosΔφ)；νbeat=|ν₂−ν₁|；Tbeat=1/νbeat",
              "explanation": "同方向同频率振动可用旋转矢量相加。两个等幅近频振动形成拍，包络含绝对值，所以相邻响度最大值的间隔是拍频的倒数。",
              "explanationEn": "Add same-direction, same-frequency oscillations as phasors. Two equal-amplitude nearby frequencies produce beats; because loudness follows the absolute envelope, successive maxima are separated by 1/|ν₂−ν₁|.",
              "mistake": "反相合振幅应取|A₁−A₂|；不要把包络余弦中的频率差一半当成拍频。"
            }
          ],
          "questions": [
            {
              "id": "vib-01",
              "type": "single",
              "question": "质点作简谐振动，A=0.12 m、T=2 s；t=0时x₀=0.06 m且向+x运动。以下哪一组振动式、t=T/4时的(x,v,a)以及首次经过平衡位置的时刻全部正确？",
              "questionEn": "A particle undergoes SHM with A=0.12 m and T=2 s. Initially x₀=0.06 m and it moves toward +x. Which set gives the correct motion equation, (x,v,a) at t=T/4, and first equilibrium-crossing time?",
              "options": [
                {"id":"A","text":"x=0.12cos(πt−π/3) m；(0.1039 m, −0.1885 m/s, −1.025 m/s²)；t=5/6 s","textEn":"x=0.12cos(πt−π/3) m; (0.1039 m, −0.1885 m/s, −1.025 m/s²); t=5/6 s"},
                {"id":"B","text":"x=0.12cos(πt+π/3) m；(0.1039 m, +0.1885 m/s, −1.025 m/s²)；t=1/3 s","textEn":"x=0.12cos(πt+π/3) m; (0.1039 m, +0.1885 m/s, −1.025 m/s²); t=1/3 s"},
                {"id":"C","text":"x=0.12cos(πt−π/3) m；(0.0600 m, −0.3266 m/s, −0.592 m/s²)；t=2/3 s","textEn":"x=0.12cos(πt−π/3) m; (0.0600 m, −0.3266 m/s, −0.592 m/s²); t=2/3 s"},
                {"id":"D","text":"x=0.12cos(πt−π/6) m；(1.04 m, −0.1885 m/s, −1.025 m/s²)；t=5/6 s","textEn":"x=0.12cos(πt−π/6) m; (1.04 m, −0.1885 m/s, −1.025 m/s²); t=5/6 s"}
              ],
              "answer": ["A"],
              "hint": "先由ω=2π/T求角频率；cosφ₀=1/2还不够，必须用v₀>0选择象限。",
              "hintEn": "First compute ω=2π/T. The condition cosφ₀=1/2 is insufficient; use v₀>0 to select the quadrant.",
              "explanation": "步骤1：ω=2π/2=π rad/s。由cosφ₀=x₀/A=0.06/0.12=1/2得φ₀=±π/3；又v₀=−Aωsinφ₀>0，所以sinφ₀<0，唯一主值φ₀=−π/3，故x=0.12cos(πt−π/3) m。步骤2：t=T/4=0.5 s时相位θ=π/2−π/3=π/6，因此x=0.12cos(π/6)=0.06√3=0.1039 m，v=−0.12πsin(π/6)=−0.06π=−0.1885 m/s，a=−ω²x=−π²×0.06√3=−1.025 m/s²。步骤3：从初始相位−π/3到首次x=0且继续负向运动的相位π/2，需增加5π/6，所以t=(5π/6)/π=5/6=0.833 s。答案A。易错点：速度符号决定初相；首次过平衡不能用x₀/v₀，因为速度并非常量；资料中1.04 m是排印错误，正确为0.1039 m。",
              "explanationEn": "Step 1: ω=π rad/s. Since cosφ₀=1/2 and v₀=−Aωsinφ₀>0, the phase must be φ₀=−π/3. Step 2: at t=0.5 s the phase is π/6, giving x=0.06√3=0.1039 m, v=−0.06π=−0.1885 m/s and a=−π²x=−1.025 m/s². Step 3: the first zero with negative velocity occurs at phase π/2; the advance is 5π/6, so t=5/6 s. Thus A is correct. Common errors are choosing +π/3 by ignoring the velocity sign, treating the motion as uniform, or copying the source's misprinted 1.04 m.",
              "difficulty": 3,
              "tags": ["简谐振动", "初相", "综合计算"],
              "source": "课件原题重解｜S9 PDF p.30；S10 PDF pp.2–5"
            },
            {
              "id": "vib-02",
              "type": "boolean",
              "question": "判断：x=3cos(3t+π/6)的旋转矢量长为3、初角为π/6、以3 rad/s逆时针转动；振子从平衡位置向正方向出发到x=A/2需T/12，因此“这段需T/8”的说法错误。",
              "questionEn": "True or false: for x=3cos(3t+π/6), the phasor has length 3, initial angle π/6 and counterclockwise angular speed 3 rad/s. Starting at equilibrium toward +x, the particle reaches A/2 in T/12, so the claim T/8 is false.",
              "options": [
                {"id":"true","text":"正确","textEn":"True"},
                {"id":"false","text":"错误","textEn":"False"}
              ],
              "answer": ["true"],
              "hint": "出发点相位为−π/2；到A/2且仍向正方向时相位为−π/3。",
              "hintEn": "The starting phase is −π/2; at A/2 while still moving positively, the phase is −π/3.",
              "explanation": "振动式直接给出矢量长度A=3、t=0时的角度π/6和角速度ω=3 rad/s，周期T=2π/3。对第二问，从平衡向正方向出发对应θ₁=−π/2；到x=A/2且速度仍为正时，cosθ₂=1/2且sinθ₂<0，所以θ₂=−π/3。转角Δθ=θ₂−θ₁=π/6，故t=Δθ/ω=(π/6)/(2π/T)=T/12，不是T/8。再由平衡到端点共需T/4，可得A/2到A还需T/4−T/12=T/6。故整句判断为正确。易错点：矢量匀速旋转不代表投影匀速，前半段位移不等于前八分之一周期。",
              "explanationEn": "The phasor length, initial angle and angular speed are 3, π/6 and 3 rad/s. The phase advances from −π/2 at equilibrium to −π/3 at A/2, so Δθ=π/6 and t=Δθ/ω=T/12. The remaining trip from A/2 to A takes T/6. Therefore the whole statement is true. The pitfall is to confuse uniform phasor rotation with uniform motion of its projection.",
              "difficulty": 2,
              "tags": ["旋转矢量", "非匀速计时", "判断"],
              "source": "课件“判断”题改写并补充｜S9 PDF pp.22–29"
            },
            {
              "id": "vib-03",
              "type": "numeric",
              "question": "水平弹簧振子m=0.50 kg、k=200 N/m、A=0.10 m。其总机械能是多少焦耳？解析同时给出x=0.060 m处的Ep、Ek、速率及一周期平均动能。",
              "questionEn": "A horizontal spring oscillator has m=0.50 kg, k=200 N/m and A=0.10 m. Enter its total mechanical energy in joules. The solution also evaluates Ep, Ek, speed at x=0.060 m and the period-averaged kinetic energy.",
              "options": [],
              "answer": "1.00",
              "tolerance": 0.005,
              "unit": "J",
              "hint": "总能量可在端点计算：E=½kA²；其他位置用Ek=E−½kx²。",
              "hintEn": "Evaluate total energy at an endpoint using E=½kA²; elsewhere use Ek=E−½kx².",
              "explanation": "总能量E=½kA²=½×200×(0.10)²=1.00 J，故填1.00。x=0.060 m处Ep=½kx²=100×0.060²=0.360 J，Ek=E−Ep=1.00−0.360=0.640 J；由½mv²=Ek得|v|=√(2Ek/m)=√(1.28/0.50)=1.60 m/s，速度可正可负。ω=√(k/m)=√(200/0.50)=20 rad/s，一周期平均动能E/2=0.500 J。易错点：只给位置无法确定v的符号；平均动能不是零，也不是总能量。",
              "explanationEn": "E=½kA²=½(200)(0.10)²=1.00 J. At x=0.060 m, Ep=100(0.060)²=0.360 J and Ek=0.640 J. Therefore |v|=√(2Ek/m)=1.60 m/s, with an undetermined sign. Also ω=20 rad/s and the mean kinetic energy is E/2=0.500 J. Do not assign a sign to kinetic energy or infer velocity direction from position alone.",
              "difficulty": 2,
              "tags": ["振动能量", "数值填空"],
              "source": "新编数值变式｜S10 PDF pp.6–12"
            },
            {
              "id": "vib-04",
              "type": "single",
              "question": "同方向同频率振动x₁=3cosωt与x₂=4cos(ωt+π/2)叠加，合振幅与初相是哪一组？长度单位相同。",
              "questionEn": "Two collinear oscillations x₁=3cosωt and x₂=4cos(ωt+π/2) are superposed. Which pair gives the resultant amplitude and initial phase?",
              "options": [
                {"id":"A","text":"A=5，φ=atan2(4,3)=0.9273 rad","textEn":"A=5, φ=atan2(4,3)=0.9273 rad"},
                {"id":"B","text":"A=7，φ=π/2","textEn":"A=7, φ=π/2"},
                {"id":"C","text":"A=1，φ=−0.9273 rad","textEn":"A=1, φ=−0.9273 rad"},
                {"id":"D","text":"A=5，φ=atan2(3,4)=0.6435 rad","textEn":"A=5, φ=atan2(3,4)=0.6435 rad"}
              ],
              "answer": ["A"],
              "hint": "把两个振动看成互相垂直的旋转矢量，分别合成余弦分量和正弦分量。",
              "hintEn": "Treat the oscillations as perpendicular phasors and combine their cosine and sine components separately.",
              "explanation": "两振动相位差Δφ=π/2，故A=√[3²+4²+2×3×4cos(π/2)]=√25=5。分量法给Acosφ=3、Asinφ=4，所以cosφ=3/5、sinφ=4/5，φ=atan2(4,3)=0.9273 rad，合振动x=5cos(ωt+0.9273)。答案A。D把两个分量次序颠倒；B误当成同相相加；C误当成反相相减。易错点：由tanφ求角时必须结合两个分量判断象限；若反相，振幅应取绝对值。",
              "explanationEn": "The phase difference is π/2, so A=√(3²+4²)=5. Component addition gives Acosφ=3 and Asinφ=4, hence φ=atan2(4,3)=0.9273 rad and x=5cos(ωt+0.9273). Answer A. The common errors are adding amplitudes as though they were in phase, subtracting them as though opposite, or swapping the components when finding the phase.",
              "difficulty": 2,
              "tags": ["振动叠加", "旋转矢量"],
              "source": "新编变式｜S10 PDF pp.14–16"
            },
            {
              "id": "vib-05",
              "type": "multiple",
              "question": "两个等幅、同方向振动的频率为256 Hz和260 Hz。关于叠加后的拍，下列哪些说法正确？",
              "questionEn": "Two equal-amplitude, collinear oscillations have frequencies 256 Hz and 260 Hz. Which statements about the resulting beats are correct?",
              "options": [
                {"id":"A","text":"拍频为4 Hz","textEn":"The beat frequency is 4 Hz"},
                {"id":"B","text":"相邻两次最强声相隔0.25 s","textEn":"Successive loudness maxima are 0.25 s apart"},
                {"id":"C","text":"快速载波的平均频率为258 Hz","textEn":"The mean rapid-carrier frequency is 258 Hz"},
                {"id":"D","text":"包络余弦中的2 Hz就是响度拍频，故最强声每0.50 s出现一次","textEn":"The 2 Hz in the cosine envelope is the loudness beat frequency, so maxima occur every 0.50 s"}
              ],
              "answer": ["A","B","C"],
              "hint": "和差化积后包络含cos[2π(ν₂−ν₁)t/2]，但响度看包络绝对值。",
              "hintEn": "The product form contains cos[2π(ν₂−ν₁)t/2], but loudness follows the absolute envelope.",
              "explanation": "拍频νb=|260−256|=4 Hz，所以A正确；相邻响度最大值间隔Tb=1/νb=0.25 s，B正确；平均载波频率νavg=(256+260)/2=258 Hz，C正确。和差化积可得x=2Acos[2π×2t]cos[2π×258t+φ]，包络余弦本身以2 Hz变号，但响度使用|2Acos(2π×2t)|，绝对值使最大值频率加倍为4 Hz，故D错误。易错点：不要再把0.25 s除以2，也不要把2 Hz当成最终拍频。",
              "explanationEn": "The beat frequency is |260−256|=4 Hz and successive loudness maxima are 1/4=0.25 s apart. The carrier frequency is (256+260)/2=258 Hz, so A, B and C are correct. Although the written cosine envelope contains 2 Hz, its absolute value reaches a maximum twice per cosine period, giving 4 Hz rather than 2 Hz. Therefore D is false.",
              "difficulty": 2,
              "tags": ["拍频", "多选", "包络"],
              "source": "新编变式｜S10 PDF pp.17–20"
            }
          ]
        },
        {
          "id": "mechanical-wave-functions",
          "title": "机械波函数与相位",
          "titleEn": "Mechanical Wave Functions and Phase",
          "summary": "由参考点振动和时间延迟建立行波，处理换原点、空间相位差、波形斜率与质点速度。",
          "summaryEn": "Build travelling waves from a reference oscillation and time delay, then handle origin shifts, spatial phase, waveform slope and particle velocity.",
          "keyPoints": [
            {
              "id": "kp-wave-parameters",
              "title": "行波参数与传播对象",
              "titleEn": "Travelling-Wave Parameters and What Propagates",
              "formula": "u=λν=λ/T；ω=2πν；k=2π/λ=ω/u",
              "explanation": "机械波传播的是振动状态、相位和能量，介质质点不随波整体迁移。频率由波源决定，波速由介质决定；跨介质时频率不变而波长可改变。",
              "explanationEn": "A mechanical wave transports oscillation state, phase and energy, not bulk matter. The source fixes frequency and the medium fixes wave speed; frequency stays unchanged across a boundary while wavelength may change.",
              "mistake": "波速u与质点速度vy=∂y/∂t不是同一个量；波数k也不是弹簧劲度系数。"
            },
            {
              "id": "kp-wave-delay",
              "title": "由时间延迟写波函数",
              "titleEn": "Wave Function from Time Delay",
              "formula": "+x传播：y(x,t)=yr[t−(x−xr)/u]；−x传播：y(x,t)=yr[t+(x−xr)/u]",
              "explanation": "沿+x时，下游点比参考点晚(x−xr)/u重复状态，所以用推迟时间。若xr=0，可写成Acos(ωt−kx+φ₀)；沿−x则kx项取正号。",
              "explanationEn": "For +x propagation, a downstream point repeats the reference state later, hence the retarded time. With xr=0 the form is Acos(ωt−kx+φ₀); for −x propagation the kx term has the opposite sign.",
              "mistake": "不要只背正负号；用等相位线x=±ut+常量检查传播方向，并回代参考点的初位移和初速度。"
            },
            {
              "id": "kp-wave-origin-phase",
              "title": "换原点与固定时刻相位差",
              "titleEn": "Origin Shifts and Spatial Phase Difference",
              "formula": "+x波：Φ₂−Φ₁=−k(x₂−x₁)；−x波：Φ₂−Φ₁=+k(x₂−x₁)",
              "explanation": "换坐标原点只改变数学表达，不改变物理波。必须把旧坐标用新坐标表示后代入；相位加减2mπ表示同一状态，最后可按主值归一化。",
              "explanationEn": "Changing the coordinate origin changes the expression, not the physical wave. Substitute old coordinates in terms of new ones. Phases differing by 2mπ describe the same state and may be normalized at the end.",
              "mistake": "不要只改变坐标字母；计算相位差前先明确谁减谁，并固定比较时刻。"
            },
            {
              "id": "kp-wave-graph-slope",
              "title": "振动图、波形图与质点速度",
              "titleEn": "Time Graphs, Snapshot Graphs and Particle Velocity",
              "formula": "+x波：vy=−u·∂y/∂x；−x波：vy=+u·∂y/∂x",
              "explanation": "y−t图描述一个质点并给出T，y−x图描述某时刻整列波并给出λ。已知波形斜率与质点运动方向可判传播方向。",
              "explanationEn": "A y−t graph describes one particle and gives T, while a y−x snapshot gives λ. Waveform slope together with particle motion determines propagation direction.",
              "mistake": "只给原点y−t曲线不能独立判断传播方向；波向−x不表示质点都向−y运动。"
            }
          ],
          "questions": [
            {
              "id": "wave-photo-01",
              "type": "single",
              "question": "老师照片原题：简谐波λ=0.04 m，沿+x传播，u=1 m/s，A=0.03 m；t=0时原点质点向下通过平衡位置，向上为正。以下哪组波函数、xa=0.05 m处振动式和归一化初相正确？x以m、t以s代入。",
              "questionEn": "Teacher's photographed original: a harmonic wave has λ=0.04 m, u=1 m/s, A=0.03 m and travels toward +x. At t=0 the origin crosses equilibrium downward, with upward positive. Which set gives the wave function, vibration at xa=0.05 m and normalized initial phase? Use x in metres and t in seconds.",
              "options": [
                {"id":"A","text":"y=0.03cos[50π(t−x)+π/2] m；ya=0.03cos(50πt) m；φa=0","textEn":"y=0.03cos[50π(t−x)+π/2] m; ya=0.03cos(50πt) m; φa=0"},
                {"id":"B","text":"y=0.03cos[50π(t+x)+π/2] m；ya=0.03cos(50πt+3π) m；φa=π","textEn":"y=0.03cos[50π(t+x)+π/2] m; ya=0.03cos(50πt+3π) m; φa=π"},
                {"id":"C","text":"y=0.03cos[50π(t−x)−π/2] m；ya=0.03cos(50πt−π) m；φa=π","textEn":"y=0.03cos[50π(t−x)−π/2] m; ya=0.03cos(50πt−π) m; φa=π"},
                {"id":"D","text":"y=0.03cos[25π(t−x)+π/2] m；ya=0.03cos(25πt) m；φa=0","textEn":"y=0.03cos[25π(t−x)+π/2] m; ya=0.03cos(25πt) m; φa=0"}
              ],
              "answer": ["A"],
              "hint": "向下过平衡意味着v₀<0；先定φ₀=π/2，再沿+x使用t−x/u。",
              "hintEn": "Downward crossing means v₀<0. First obtain φ₀=π/2, then use t−x/u for +x propagation.",
              "explanation": "步骤1：T=λ/u=0.04 s，ν=25 Hz，ω=2π/T=50π rad/s，k=2π/λ=50π rad/m。步骤2：设原点y₀=Acos(ωt+φ₀)。t=0时y₀=0，故φ₀=±π/2；又v₀(0)=−Aωsinφ₀<0，要求sinφ₀>0，所以φ₀=π/2，y₀=0.03cos(50πt+π/2)=−0.03sin(50πt)。步骤3：沿+x传播，y(x,t)=y₀(t−x/u)，u=1，因此y=0.03cos[50π(t−x)+π/2] m。步骤4：kxa=50π×0.05=2.5π，ya=0.03cos(50πt+π/2−2.5π)=0.03cos(50πt−2π)=0.03cos(50πt)，原始初相−2π归一化为0。答案A。检验：t=0时xa点在+A且速度为零；易错点是漏掉速度条件或把+x波写成t+x/u。",
              "explanationEn": "T=λ/u=0.04 s, so ω=50π rad/s and k=50π rad/m. At the origin, y₀(0)=0 gives φ₀=±π/2; the downward velocity selects +π/2. For +x travel, y=y₀(t−x/u), hence y=0.03cos[50π(t−x)+π/2] m. At xa=0.05 m, kxa=2.5π and ya=0.03cos(50πt−2π)=0.03cos(50πt), whose normalized initial phase is zero. Answer A. Check the initial displacement and velocity; the common errors are ignoring the velocity sign and using the wrong retarded-time sign.",
              "difficulty": 3,
              "tags": ["老师照片原题", "波函数", "初相"],
              "source": "老师照片原题｜机械波原题-相位与波函数.jpg；S10 PDF p.51（已核）"
            },
            {
              "id": "wave-photo-02",
              "type": "single",
              "question": "老师照片原题：原点振动曲线给A=0.2 m、T=2 s，t=0从平衡位置向下运动；u=2 m/s，波沿+x传播。以下哪组原点振动函数与波函数正确？x以m、t以s代入。",
              "questionEn": "Teacher's photographed original: the origin's vibration graph gives A=0.2 m, T=2 s and an initial downward crossing of equilibrium. With u=2 m/s and propagation toward +x, which pair gives the origin vibration and wave function? Use SI units for x and t.",
              "options": [
                {"id":"A","text":"y₀=0.2cos(πt+π/2) m；y=0.2cos[π(t−x/2)+π/2] m","textEn":"y₀=0.2cos(πt+π/2) m; y=0.2cos[π(t−x/2)+π/2] m"},
                {"id":"B","text":"y₀=0.2cos(πt−π/2) m；y=0.2cos[π(t−x/2)−π/2] m","textEn":"y₀=0.2cos(πt−π/2) m; y=0.2cos[π(t−x/2)−π/2] m"},
                {"id":"C","text":"y₀=0.2cos(2πt+π/2) m；y=0.2cos[2π(t−x/2)+π/2] m","textEn":"y₀=0.2cos(2πt+π/2) m; y=0.2cos[2π(t−x/2)+π/2] m"},
                {"id":"D","text":"y₀=0.2cos(πt+π/2) m；y=0.2cos[π(t+x/2)+π/2] m","textEn":"y₀=0.2cos(πt+π/2) m; y=0.2cos[π(t+x/2)+π/2] m"}
              ],
              "answer": ["A"],
              "hint": "图的横轴是t，读T而不是λ；由λ=uT再求空间参数。",
              "hintEn": "The graph's horizontal axis is time, so read T rather than λ; obtain wavelength from λ=uT.",
              "explanation": "步骤1：从y−t图读A=0.2 m、T=2 s，所以ω=2π/T=π rad/s。步骤2：t=0时y₀=0且斜率即质点速度为负，故φ₀=π/2，y₀=0.2cos(πt+π/2)=−0.2sin(πt) m。步骤3：λ=uT=2×2=4 m，k=2π/λ=π/2 rad/m。步骤4：沿+x把时间替换为t−x/u=t−x/2，得到y=0.2cos[π(t−x/2)+π/2]=0.2cos(πt−πx/2+π/2) m，也可写−0.2sin[π(t−x/2)]。答案A。等相位满足x=2t+常量，验证传播速度为+2 m/s。易错点：y−t图本身不提供传播方向，方向由题目另给；初相不能脱离速度方向死记。",
              "explanationEn": "The time graph gives A=0.2 m and T=2 s, hence ω=π rad/s. Initial downward motion through equilibrium selects φ₀=π/2, so y₀=0.2cos(πt+π/2)=−0.2sin(πt). Since λ=uT=4 m and k=π/2 rad/m, +x propagation requires t→t−x/2, yielding y=0.2cos[π(t−x/2)+π/2] m. Answer A. Constant phase gives x=2t+constant. Do not infer propagation direction from the time graph alone or use a phase inconsistent with the velocity sign.",
              "difficulty": 3,
              "tags": ["老师照片原题", "振动曲线", "波函数"],
              "source": "老师照片原题｜机械波原题-振动曲线与波函数.jpg；S10 PDF pp.52–53（已核）"
            },
            {
              "id": "vib-06",
              "type": "single",
              "question": "波以u=20 m/s沿+x传播，A点振动yA=0.03cos(4πt) m。以A为原点时C、B、D坐标依次为−13、−5、9 m。以下哪组结果正确？以B为新原点时新坐标为X。",
              "questionEn": "A wave travels toward +x at 20 m/s, with yA=0.03cos(4πt) m. Relative to A, C, B and D have coordinates −13, −5 and 9 m. Which result set is correct? X denotes the new coordinate with B as origin.",
              "options": [
                {"id":"A","text":"y=0.03cos(4πt−πx/5)；以B为原点y=0.03cos(4πt−πX/5+π)；ΦB−ΦC=−1.6π，ΦC−ΦD=4.4π","textEn":"y=0.03cos(4πt−πx/5); about B, y=0.03cos(4πt−πX/5+π); ΦB−ΦC=−1.6π, ΦC−ΦD=4.4π"},
                {"id":"B","text":"y=0.03cos(4πt+πx/5)；以B为原点y=0.03cos(4πt+πX/5+π)；ΦB−ΦC=+1.6π，ΦC−ΦD=−4.4π","textEn":"y=0.03cos(4πt+πx/5); about B, y=0.03cos(4πt+πX/5+π); ΦB−ΦC=+1.6π, ΦC−ΦD=−4.4π"},
                {"id":"C","text":"y=0.03cos(4πt−πx/10)；以B为原点相位不变；ΦB−ΦC=−0.8π，ΦC−ΦD=2.2π","textEn":"y=0.03cos(4πt−πx/10); unchanged phase about B; ΦB−ΦC=−0.8π, ΦC−ΦD=2.2π"},
                {"id":"D","text":"y=0.03cos(4πt−πx/5)；以B为原点y=0.03cos(4πt−πX/5−π)；ΦB−ΦC=1.6π，ΦC−ΦD=−4.4π","textEn":"y=0.03cos(4πt−πx/5); about B, y=0.03cos(4πt−πX/5−π); ΦB−ΦC=1.6π, ΦC−ΦD=−4.4π"}
              ],
              "answer": ["A"],
              "hint": "先求T=0.5 s、λ=10 m；B为原点时x=X−5，不是x=X+5。",
              "hintEn": "First find T=0.5 s and λ=10 m. With B as origin, x=X−5 rather than X+5.",
              "explanation": "T=2π/(4π)=0.5 s，λ=uT=10 m，k=2π/λ=π/5 rad/m。以A为原点且沿+x：y=0.03cos(4πt−πx/5) m。以B为原点，新坐标X=x+5，即x=X−5，代入得y=0.03cos(4πt−πX/5+π) m。代入xC=−13与xD=9，分别得yC=0.03cos(4πt+13π/5)，yD=0.03cos(4πt−9π/5)。固定时刻+x波有Φ₂−Φ₁=−k(x₂−x₁)，所以ΦB−ΦC=−(π/5)[−5−(−13)]=−1.6π，ΦC−ΦD=−(π/5)(−13−9)=4.4π。答案A。易错点：换原点要完成坐标代换，相位差还要注意谁减谁；相位可按2π化简但不改变结果。",
              "explanationEn": "T=0.5 s and λ=uT=10 m, so k=π/5 rad/m and y=0.03cos(4πt−πx/5). With B as origin, X=x+5 or x=X−5, giving y=0.03cos(4πt−πX/5+π). Substitution gives yC=0.03cos(4πt+13π/5) and yD=0.03cos(4πt−9π/5). For a +x wave, ΔΦ=−kΔx, hence ΦB−ΦC=−1.6π and ΦC−ΦD=4.4π. Answer A. Avoid merely renaming the coordinate or reversing the subtraction order.",
              "difficulty": 3,
              "tags": ["换原点", "相位差", "综合计算"],
              "source": "课件原题重解｜S11 PDF pp.3–7"
            },
            {
              "id": "vib-07",
              "type": "single",
              "question": "t=0波形给λ=200 m，原点y=√2A/2且vy<0；x=100 m的P点也向下运动，课件图中P处波形斜率∂y/∂x<0。f=250 Hz。以下哪组传播方向、波函数及P点结果正确？",
              "questionEn": "At t=0, λ=200 m, y(0)=√2A/2 and vy<0; P at x=100 m also moves downward, and the source snapshot has ∂y/∂x<0 at P. With f=250 Hz, which set gives the propagation direction, wave function and results at P?",
              "options": [
                {"id":"A","text":"沿−x；y=Acos(500πt+πx/100+π/4)；yP=Acos(500πt+5π/4)，vP=−500πAsin(500πt+5π/4)","textEn":"Toward −x; y=Acos(500πt+πx/100+π/4); yP=Acos(500πt+5π/4), vP=−500πAsin(500πt+5π/4)"},
                {"id":"B","text":"沿+x；y=Acos(500πt−πx/100+π/4)；yP=Acos(500πt−3π/4)，vP=−500πAsin(500πt−3π/4)","textEn":"Toward +x; y=Acos(500πt−πx/100+π/4); yP=Acos(500πt−3π/4), vP=−500πAsin(500πt−3π/4)"},
                {"id":"C","text":"沿−x；y=Acos(500πt+πx/100−π/4)；yP=Acos(500πt+3π/4)，vP=+500πAsin(500πt+3π/4)","textEn":"Toward −x; y=Acos(500πt+πx/100−π/4); yP=Acos(500πt+3π/4), vP=+500πAsin(500πt+3π/4)"},
                {"id":"D","text":"沿+x；y=Acos(250πt−πx/200+π/4)；yP=Acos(250πt)，vP=0","textEn":"Toward +x; y=Acos(250πt−πx/200+π/4); yP=Acos(250πt), vP=0"}
              ],
              "answer": ["A"],
              "hint": "对+x波vy=−u·yx，对−x波vy=+u·yx；将P的斜率和速度符号分别代入检验。",
              "hintEn": "For +x travel vy=−u·yx, whereas for −x travel vy=+u·yx. Test both using P's slope and velocity signs.",
              "explanation": "P处yx<0且vPy<0。若沿+x，则vy=−u·yx>0，与题设矛盾；若沿−x，则vy=+u·yx<0，故波沿−x。ω=2πf=500π rad/s，k=2π/λ=π/100 rad/m，所以y=Acos(500πt+πx/100+φ)。原点t=x=0时cosφ=√2/2，且vy=−500πAsinφ<0，要求sinφ>0，故φ=π/4。代入x=100 m，空间相位增加π，得yP=Acos(500πt+5π/4)，vP=∂yP/∂t=−500πAsin(500πt+5π/4)，A以m计时v单位为m/s。答案A。易错点：传播方向与质点运动方向是不同概念，速度必须对时间求偏导。",
              "explanationEn": "At P both yx and vy are negative. A +x wave would require vy=−u·yx>0, so propagation must be toward −x. With ω=500π rad/s and k=π/100 rad/m, write y=Acos(500πt+πx/100+φ). At the origin, cosφ=√2/2 and vy<0 select φ=π/4. At x=100 m the phase gains π, giving yP=Acos(500πt+5π/4) and vP=−500πAsin(500πt+5π/4). Answer A. Particle velocity is ∂y/∂t, not the waveform slope.",
              "difficulty": 3,
              "tags": ["传播方向", "波形斜率", "质点速度"],
              "source": "课件原题重解｜S11 PDF pp.8–9"
            }
          ]
        },
        {
          "id": "wave-and-double-slit-interference",
          "title": "波的干涉、驻波与双缝",
          "titleEn": "Wave Interference, Standing Waves and Double Slits",
          "summary": "用总相位判断机械波相长与相消，识别驻波节点和波腹，并计算双缝条纹及盖片平移。",
          "summaryEn": "Use total phase for constructive and destructive interference, identify standing-wave nodes and antinodes, and calculate double-slit fringes and sheet-induced shifts.",
          "keyPoints": [
            {
              "id": "kp-interference-total-phase",
              "title": "相干条件与总相位差",
              "titleEn": "Coherence and Total Phase Difference",
              "formula": "ΔΦ=Δφ₀−2π(r₂−r₁)/λ；2mπ相长，(2m+1)π相消",
              "explanation": "相干要求同频、振动方向相同或有平行分量、初相差恒定。两源振幅分别为A₁、A₂时，A²=A₁²+A₂²+2A₁A₂cosΔΦ；等幅反相才严格静止。",
              "explanationEn": "Coherent waves have equal frequency, compatible polarization and constant source phase difference. For amplitudes A₁ and A₂, A²=A₁²+A₂²+2A₁A₂cosΔΦ; complete cancellation requires equal amplitudes and opposite phase.",
              "mistake": "只有两源同相时才能把路程差mλ直接对应相长；源初相差不能漏。"
            },
            {
              "id": "kp-standing-wave",
              "title": "驻波的节点、波腹和相位",
              "titleEn": "Nodes, Antinodes and Phase in Standing Waves",
              "formula": "y=2Acoskx·cosωt；腹x=mλ/2；节x=(m+½)λ/2",
              "explanation": "两列等幅同频反向行波叠加形成驻波。相邻节点或波腹间距λ/2，最近节点—波腹间距λ/4；同一波腹段同相，跨过节点反相。",
              "explanationEn": "Two equal-amplitude opposite travelling waves form a standing wave. Adjacent nodes or antinodes are λ/2 apart, and the nearest node–antinode spacing is λ/4. Points within one loop are in phase; adjacent loops are opposite in phase.",
              "mistake": "振幅必须取|2Acoskx|；coskx<0表示反相，不是负振幅，理想驻波也没有行波式相位传播。"
            },
            {
              "id": "kp-double-slit",
              "title": "杨氏双缝条纹",
              "titleEn": "Young's Double-Slit Fringes",
              "formula": "xk亮=kDλ/d；Δx=Dλ/d；xk暗=(k−½)Dλ/d",
              "explanation": "近轴条件D≫d且小角近似下，光程差δ≈dx/D。中央k=0为明纹；同侧第1至第4级明纹之间只有3个条纹间距。",
              "explanationEn": "Under paraxial conditions D≫d and small angles, δ≈dx/D. The central k=0 fringe is bright; the first and fourth bright fringes on one side are separated by three fringe spacings.",
              "mistake": "级次差不等于题目所给序号的较大值；红光明纹间距大于紫光，不要把λ与Δx的反比关系写反。"
            },
            {
              "id": "kp-double-slit-sheet",
              "title": "薄片覆盖引起的平移",
              "titleEn": "Fringe Shift Caused by a Thin Sheet",
              "formula": "附加光程=(n−1)e；移动条纹数N=(n−1)e/λ",
              "explanation": "薄片替代同厚空气，只增加该路光程。理想情况下D、d、λ不变，条纹间距不变，整组条纹向被覆盖缝一侧平移。",
              "explanationEn": "The sheet replaces an equal thickness of air and adds optical path to that arm. With D, d and λ unchanged, the fringe spacing stays fixed and the pattern shifts toward the covered slit.",
              "mistake": "插片不是改变缝距；若N不是整数，应区分严格光程差与取整后的级次描述。"
            }
          ],
          "questions": [
            {
              "id": "vib-08",
              "type": "numeric",
              "question": "两等幅相干源A、B相距30 m，初相分别为π、0，λ=4 m。连线AB之间因相消而始终静止的点共有多少个？",
              "questionEn": "Two equal coherent sources A and B are 30 m apart, with initial phases π and 0, and λ=4 m. How many permanently stationary points lie on the segment AB due to destructive interference?",
              "options": [],
              "answer": "15",
              "tolerance": 0,
              "unit": "个",
              "hint": "令P距A为x，则rA=x、rB=30−x；必须把波源初相差π计入总相位。",
              "hintEn": "Let AP=x, so rA=x and rB=30−x. Include the source phase difference π in the total phase.",
              "explanation": "取ΔΦ=ΦA(P)−ΦB(P)，k=2π/λ=π/2 rad/m，则ΔΦ=π−k[x−(30−x)]=π+(π/2)(30−2x)。两源等幅，完全静止要求ΔΦ=(2m+1)π，所以(π/2)(30−2x)=2mπ，即30−2x=4m，x=15−2m。限制0≤x≤30，得到x=1,3,5,…,27,29 m，共(29−1)/2+1=15个，填15。易错点：两源已经反相，不能再机械使用“波程差半波长奇数倍相消”；只有等幅才保证合振幅严格为零。",
              "explanationEn": "With ΔΦ=ΦA−ΦB and k=π/2 rad/m, ΔΦ=π+(π/2)(30−2x). Equal amplitudes give complete cancellation when ΔΦ=(2m+1)π, hence 30−2x=4m and x=15−2m. Restricting 0≤x≤30 gives x=1,3,…,29 m, a total of 15 points. The source phase reversal must be included; the usual path-difference rule for in-phase sources does not apply directly.",
              "difficulty": 3,
              "tags": ["相干波源", "静止点", "数值填空"],
              "source": "课件原题重解｜S11 PDF pp.18–20"
            },
            {
              "id": "vib-09",
              "type": "multiple",
              "question": "两列反向波振幅均为0.020 m，λ=0.80 m，f=50 Hz，写成Acos(ωt∓kx)。关于形成的驻波，下列哪些说法正确？q=0,1,2,…且x≥0。",
              "questionEn": "Two opposite waves each have amplitude 0.020 m, λ=0.80 m and f=50 Hz, written Acos(ωt∓kx). Which statements about the standing wave are correct? Here q=0,1,2,… and x≥0.",
              "options": [
                {"id":"A","text":"y=0.040cos(2.5πx)cos(100πt) m","textEn":"y=0.040cos(2.5πx)cos(100πt) m"},
                {"id":"B","text":"波腹x=0.40q m，波节x=(0.20+0.40q) m","textEn":"Antinodes: x=0.40q m; nodes: x=(0.20+0.40q) m"},
                {"id":"C","text":"相邻波节间距0.40 m，最近波节—波腹间距0.20 m","textEn":"Adjacent nodes are 0.40 m apart; nearest node–antinode spacing is 0.20 m"},
                {"id":"D","text":"cos(2.5πx)<0的区域具有负振幅，并与其他区域同相","textEn":"Regions with cos(2.5πx)<0 have negative amplitude and oscillate in phase with the other regions"}
              ],
              "answer": ["A","B","C"],
              "hint": "先用cos(α−β)+cos(α+β)=2cosαcosβ，再分别令空间因子绝对值最大或为零。",
              "hintEn": "Use cos(α−β)+cos(α+β)=2cosαcosβ, then maximize or zero the absolute spatial factor.",
              "explanation": "k=2π/0.80=2.5π rad/m，ω=2πf=100π rad/s。两波相加得y=2Acoskxcosωt=0.040cos(2.5πx)cos(100πt) m，A正确。波腹满足2.5πx=qπ，所以x=0.40q m；波节满足2.5πx=(q+½)π，所以x=0.20+0.40q m，B正确。相邻节或腹间距λ/2=0.40 m，最近节腹间距λ/4=0.20 m，C正确。局部振幅为|0.040cos(2.5πx)|，空间因子为负只表示该段与相邻段反相，不存在负振幅，D错误。",
              "explanationEn": "Here k=2.5π rad/m and ω=100π rad/s. Superposition gives y=0.040cos(2.5πx)cos(100πt) m. Antinodes satisfy kx=qπ and nodes kx=(q+½)π, yielding the positions in B. The spacings in C are λ/2=0.40 m and λ/4=0.20 m. D is false because local amplitude is an absolute value; a negative spatial factor means opposite phase, not negative amplitude.",
              "difficulty": 2,
              "tags": ["驻波", "波节波腹", "多选"],
              "source": "新编数值变式｜S11 PDF pp.21–26"
            },
            {
              "id": "vib-10",
              "type": "numeric",
              "question": "双缝d=0.2 mm、屏距D=0.8 m，同侧第1至第4级明纹间距7.5 mm。求入射光波长，填多少nm；解析同时给出改用600 nm光时的相邻明纹间距。",
              "questionEn": "For a double slit with d=0.2 mm and screen distance D=0.8 m, the first and fourth bright fringes on the same side are 7.5 mm apart. Enter the wavelength in nm. The solution also finds the adjacent-fringe spacing for 600 nm light.",
              "options": [],
              "answer": "625",
              "tolerance": 1,
              "unit": "nm",
              "hint": "第1至第4级同侧明纹相差3个条纹间距，不是4个。",
              "hintEn": "The first and fourth bright fringes on one side span three spacings, not four.",
              "explanation": "明纹位置xk=kDλ/d，所以x4−x1=(4−1)Dλ/d=3Dλ/d。代入SI单位：λ=d(x4−x1)/(3D)=(2.0×10⁻⁴×7.5×10⁻³)/(3×0.8)=6.25×10⁻⁷ m=625 nm，填625。若λ=600 nm，则相邻明纹间距Δx=Dλ/d=0.8×600×10⁻⁹/(2.0×10⁻⁴)=2.40×10⁻³ m=2.40 mm。易错点：级次差是4−1=3；原资料第二问的600 mm应按600 nm理解，单位必须先统一。",
              "explanationEn": "Since xk=kDλ/d, x4−x1=3Dλ/d. Therefore λ=(2.0×10⁻⁴)(7.5×10⁻³)/(3×0.8)=6.25×10⁻⁷ m=625 nm. For 600 nm light, Δx=Dλ/d=2.40×10⁻³ m=2.40 mm. The common errors are using four intervals instead of three and mixing millimetres, metres and nanometres; the source's second-part unit is corrected to 600 nm.",
              "difficulty": 2,
              "tags": ["杨氏双缝", "波长", "数值填空"],
              "source": "课件原题重解｜S13 PDF p.15，例10.1"
            },
            {
              "id": "vib-11",
              "type": "multiple",
              "question": "双缝用λ=550 nm光照射，上方S1覆盖n=1.58、e=6.6 μm的云母片。下列哪些说法正确？",
              "questionEn": "A double slit is illuminated by 550 nm light. A mica sheet with n=1.58 and e=6.6 μm covers the upper slit S1. Which statements are correct?",
              "options": [
                {"id":"A","text":"零级明纹向上方被覆盖缝一侧移动","textEn":"The zero-order bright fringe shifts upward, toward the covered slit"},
                {"id":"B","text":"理想情况下条纹间距不变","textEn":"Ideally, the fringe spacing remains unchanged"},
                {"id":"C","text":"图样约移动6.96≈7个条纹","textEn":"The pattern shifts by about 6.96≈7 fringes"},
                {"id":"D","text":"所给数据使原中央点严格成为第7级明纹，不存在非整数误差","textEn":"The given data make the original centre exactly a seventh-order bright fringe with no noninteger discrepancy"}
              ],
              "answer": ["A","B","C"],
              "hint": "云母片使S1一路增加光程(n−1)e；比较新零级所需的几何光程差。",
              "hintEn": "The sheet adds optical path (n−1)e to the S1 arm; examine the geometric path difference required by the new zero order.",
              "explanation": "附加光程(n−1)e=(1.58−1)×6.6=3.828 μm。新零级要求几何光程差补偿这部分，因此零级向被覆盖的上方缝一侧移动，A正确。D、d、λ未变，Δx=Dλ/d不变，B正确。移动数N=(n−1)e/λ=3.828/0.550=6.96≈7，C正确。原中央点的总光程差约−3.828 μm=−6.96λ，按课件取整可称约第7级明纹，但严格说不是整数级，所以D的“严格”错误。易错点：插片并未改变缝距，移动方向也不是远离被覆盖缝。",
              "explanationEn": "The added optical path is (n−1)e=0.58×6.6=3.828 μm. The zero-order fringe shifts toward the covered upper slit, while Δx=Dλ/d remains fixed. The shift is N=3.828/0.550=6.96≈7 fringes, so A, B and C are correct. At the original centre the magnitude is 6.96 wavelengths, only approximately seventh order after rounding; hence D's claim of exactness is false.",
              "difficulty": 3,
              "tags": ["双缝", "薄片", "条纹平移"],
              "source": "课件原题重解并补充数值｜S13 PDF pp.17–18"
            }
          ]
        },
        {
          "id": "thin-films-and-diffraction",
          "title": "薄膜干涉与衍射分辨",
          "titleEn": "Thin-Film Interference and Diffraction Resolution",
          "summary": "先数反射相变再处理薄膜、劈尖和牛顿环，并用单缝及圆孔公式计算衍射宽度与分辨极限。",
          "summaryEn": "Count reflection phase reversals before treating films, wedges and Newton's rings, then use single-slit and circular-aperture relations for widths and resolution.",
          "keyPoints": [
            {
              "id": "kp-thin-film-phase",
              "title": "薄膜光程差与半波损失",
              "titleEn": "Thin-Film Optical Path and Half-Wave Loss",
              "formula": "δ=2n₂e cosγ+Δref；Δref=0或λ/2；明δ=mλ，暗δ=(m+½)λ",
              "explanation": "低到高折射率反射有π相变，高到低没有。两束反射光恰好一次相变时加λ/2，两次都有或都没有则相对附加量为零；垂直入射时传播光程差为2n₂e。",
              "explanationEn": "Reflection from lower to higher index introduces a π phase reversal. Exactly one such reversal between the two reflected beams adds λ/2; two or none gives no relative term. At normal incidence the propagation contribution is 2n₂e.",
              "mistake": "不要见薄膜就机械加λ/2；先写n₁、n₂、n₃大小关系，并保证级次对应非负膜厚。"
            },
            {
              "id": "kp-wedge",
              "title": "劈尖等厚条纹",
              "titleEn": "Equal-Thickness Fringes in a Wedge",
              "formula": "Δe=λ/(2n)；l=λ/(2nθ)；D=Lλ/(2nl)",
              "explanation": "小角劈尖局部厚度e≈xθ，相邻同类条纹对应固定厚度差。N条条纹首尾只有N−1个间隔；有无相对半波损失决定接触棱边明暗。",
              "explanationEn": "For a small-angle wedge, e≈xθ and adjacent like fringes correspond to a fixed thickness increment. N fringes have N−1 intervals; relative half-wave loss determines whether the contact edge is bright or dark.",
              "mistake": "条纹条数不能当间隔数；不要把膜折射率漏掉，也不要把细丝直径与条纹间距混用。"
            },
            {
              "id": "kp-newton-rings",
              "title": "牛顿环与平方差",
              "titleEn": "Newton's Rings and Squared-Difference Method",
              "formula": "r暗,k²=kRλ/n；D(k+m)²−Dk²=4mRλ/n",
              "explanation": "球面半径R远大于膜厚时r²≈2Re。常见空气膜反射观察有一条相对半波损失，中心接触良好时为零级暗斑；用直径平方差可消去中心定位误差。",
              "explanationEn": "For R much larger than film thickness, r²≈2Re. In the usual reflected-air-film arrangement one relative phase reversal gives a dark central contact. Diameter-squared differences remove centre-location error.",
              "mistake": "半径与√k成正比而非与k成正比；计算平方差时用r(k+m)²−rk²，不是(r(k+m)−rk)²。"
            },
            {
              "id": "kp-single-slit",
              "title": "单缝夫琅禾费衍射",
              "titleEn": "Single-Slit Fraunhofer Diffraction",
              "formula": "暗纹a sinθ=kλ；中央宽Δθ₀=2λ/a，Δx₀=2fλ/a；次极大近似a sinθ≈(k+½)λ",
              "explanation": "暗纹条件是精确重点，中央主极大位于θ=0。小角时第一暗纹位置x₁≈fλ/a，中央全宽是其2倍；次极大公式来自课件的半波带近似。",
              "explanationEn": "The minimum condition is exact, and the central maximum lies at θ=0. At small angles the first minimum is x₁≈fλ/a and the full central width is twice that. The secondary-maximum relation is the course's half-period-zone approximation.",
              "mistake": "不要把中央宽度与第一暗纹位置混为一谈，也不要把单缝暗纹kλ与双缝暗纹(k+½)λ混淆。"
            },
            {
              "id": "kp-circular-resolution",
              "title": "圆孔爱里斑与瑞利判据",
              "titleEn": "Airy Pattern and Rayleigh Criterion",
              "formula": "δθmin=1.22λ/D；rAiry=1.22fλ/D；分辨本领=D/(1.22λ)",
              "explanation": "两个非相干涉点恰可分辨时，一个爱里斑中心落在另一个第一暗环。增大孔径D或减小λ会减小最小分辨角并提高分辨本领。",
              "explanationEn": "At the Rayleigh limit, one Airy maximum falls on the other's first minimum. Increasing aperture D or decreasing λ reduces the angular limit and increases resolving power.",
              "mistake": "最小分辨角越小越好，分辨本领是其倒数越大越好；这里的D是孔径直径，不是双缝屏距。"
            }
          ],
          "questions": [
            {
              "id": "vib-12",
              "type": "single",
              "question": "(a)空气中肥皂膜n=1.33、e=320 nm，白光垂直入射，反射可见光中哪个波长增强？(b)玻璃(n=1.50)上油膜n=1.30，500 nm与700 nm在反射中相继消失，膜厚多少？哪组结果正确？",
              "questionEn": "(a) A soap film in air has n=1.33 and e=320 nm at normal incidence. Which visible wavelength is enhanced in reflection? (b) Oil of n=1.30 lies on glass of n=1.50; 500 nm and 700 nm vanish successively in reflection. Which result pair is correct?",
              "options": [
                {"id":"A","text":"(a)567.5 nm；(b)673.1 nm","textEn":"(a) 567.5 nm; (b) 673.1 nm"},
                {"id":"B","text":"(a)1702.4 nm；(b)673.1 nm","textEn":"(a) 1702.4 nm; (b) 673.1 nm"},
                {"id":"C","text":"(a)567.5 nm；(b)1.309 μm","textEn":"(a) 567.5 nm; (b) 1.309 μm"},
                {"id":"D","text":"(a)340.5 nm；(b)6.731×10⁻⁴ m","textEn":"(a) 340.5 nm; (b) 6.731×10⁻⁴ m"}
              ],
              "answer": ["A"],
              "hint": "肥皂膜两反射只有一次π相变；油膜在空气/油/玻璃链中两次反射都有π相变。",
              "hintEn": "The soap film has one relative π reversal; for air/oil/glass both reflections have reversals and their relative terms cancel.",
              "explanation": "(a)空气→膜有半波损失，膜→空气没有，恰一条相对半波损失。反射相长2ne+λ/2=mλ，所以λ=4ne/(2m−1)。m=1,2,3分别给1702.4、567.5、340.5 nm，可见区主要增强567.5 nm。(b)空气→油、油→玻璃均低到高，两次相变抵消，无相对半波损失，反射相消2ne=(m+½)λ。500 nm对应较高一级m=k，700 nm对应相邻较低一级m=k−1，故(2k+1)500=(2k−1)700，解得k=3；e=7×500/(4×1.30)=673.1 nm=6.731×10⁻⁷ m。答案A。易错点：两问明暗条件不同源于反射次数不同；700 nm对应较低级次，且673.1 nm不能误写成6.731×10⁻⁴ m。",
              "explanationEn": "For the soap film, one relative half-wave loss gives constructive reflection when 2ne+λ/2=mλ, or λ=4ne/(2m−1). Successive orders give 1702.4, 567.5 and 340.5 nm, so the visible enhanced wavelength is 567.5 nm. For oil on glass, both reflections reverse phase, so destructive reflection requires 2ne=(m+½)λ. Adjacent disappearing wavelengths satisfy (2k+1)500=(2k−1)700, giving k=3 and e=7×500/(4×1.30)=673.1 nm. Answer A. Count phase reversals before selecting a formula and check unit conversions.",
              "difficulty": 3,
              "tags": ["薄膜", "半波损失", "反射颜色"],
              "source": "两道课件原题合并重解｜S13 PDF pp.30–31"
            },
            {
              "id": "vib-13",
              "type": "single",
              "question": "(a)空气/SiO₂/Si满足n₁<n₂<n₃，n₂=1.46、λ=546.1 nm，从棱边到最厚处有7个条纹间距；(b)空气劈尖夹细丝，λ=589.3 nm、L=28.880 mm，30条明纹首尾距离4.295 mm。哪组棱边性质、膜厚和丝径正确？",
              "questionEn": "(a) An air/SiO₂/Si wedge has n₁<n₂<n₃, n₂=1.46 and λ=546.1 nm, with seven fringe intervals to the thick end. (b) An air wedge holds a wire, with λ=589.3 nm, L=28.880 mm and 30 bright fringes spanning 4.295 mm. Which set gives the edge type, film thickness and wire diameter?",
              "options": [
                {"id":"A","text":"棱边为明纹；e=1.309 μm；丝径D=57.45 μm","textEn":"Bright edge; e=1.309 μm; wire diameter D=57.45 μm"},
                {"id":"B","text":"棱边为暗纹；e=1.309 μm；丝径D=59.40 μm","textEn":"Dark edge; e=1.309 μm; wire diameter D=59.40 μm"},
                {"id":"C","text":"棱边为明纹；e=1.360 μm；丝径D=57.45 μm","textEn":"Bright edge; e=1.360 μm; wire diameter D=57.45 μm"},
                {"id":"D","text":"棱边为暗纹；e=0.935 μm；丝径D=57.45 μm","textEn":"Dark edge; e=0.935 μm; wire diameter D=57.45 μm"}
              ],
              "answer": ["A"],
              "hint": "(a)两次反射相变抵消；(b)30条明纹只有29个间隔，先求l=4.295/29 mm。",
              "hintEn": "(a) The two reflection reversals cancel. (b) Thirty fringes have 29 intervals, so first compute l=4.295/29 mm.",
              "explanation": "(a)n₁<n₂<n₃使两次反射均低到高，无相对半波损失，e=0时δ=0，棱边为明纹。相邻同类纹厚度差λ/(2n₂)，7个间隔给e=7λ/(2n₂)=7×546.1/(2×1.46)=1309.1 nm=1.309 μm。(b)30条明纹只有29个间隔，l=4.295/29=0.148103 mm。空气n=1，小角θ=D/L=λ/(2l)，故D=Lλ/(2l)=28.880×589.3×10⁻⁶/(2×0.148103) mm=0.05745 mm=57.45 μm。答案A。易错点：条数与间隔数不同；资料中SiO₂厚度1.36 μm为排印误差，按所给数据重算为1.309 μm。",
              "explanationEn": "Both reflections are from lower to higher index, so there is no relative half-wave term and the zero-thickness edge is bright. Seven intervals give e=7λ/(2n₂)=1309.1 nm=1.309 μm. For the wire, 30 fringes have 29 intervals, so l=4.295/29=0.148103 mm. Combining θ=D/L with l=λ/(2θ) gives D=Lλ/(2l)=0.05745 mm=57.45 μm. Answer A. Use 29 rather than 30 intervals and the recalculated thickness rather than the source's misprint.",
              "difficulty": 3,
              "tags": ["劈尖", "条纹间隔", "细丝直径"],
              "source": "课件原题重解｜S13 PDF pp.38–41，例10.4、10.5"
            },
            {
              "id": "vib-14",
              "type": "numeric",
              "question": "钠光λ=589.3 nm，牛顿环第k暗环半径4 mm，第k+5暗环半径6 mm，空气膜n=1。透镜曲率半径R是多少米？",
              "questionEn": "For Newton's rings in sodium light λ=589.3 nm, dark rings k and k+5 have radii 4 mm and 6 mm in an air film n=1. What is the lens radius of curvature R in metres?",
              "options": [],
              "answer": "6.788",
              "tolerance": 0.01,
              "unit": "m",
              "hint": "用r(k+5)²−rk²=5Rλ，避免先求未知级次k。",
              "hintEn": "Use r(k+5)²−rk²=5Rλ so that the unknown order k cancels.",
              "explanation": "空气膜反射暗环满足rk²=kRλ，故r(k+5)²−rk²=5Rλ。半径平方差为(6²−4²) mm²=20×10⁻⁶ m²，因此R=20×10⁻⁶/[5×589.3×10⁻⁹]=6.788 m，填6.788。回代rk=4 mm得k=16×10⁻⁶/(6.788×589.3×10⁻⁹)≈4.00，自洽。易错点：先分别平方再相减，不能算(6−4)²；半径与√k成正比，用两环平方差可免去找中央暗斑的误差。",
              "explanationEn": "For reflected dark rings, rk²=kRλ, so subtracting gives r(k+5)²−rk²=5Rλ. The squared-radius difference is (6²−4²)×10⁻⁶=20×10⁻⁶ m², hence R=20×10⁻⁶/(5×589.3×10⁻⁹)=6.788 m. Back-substitution with rk=4 mm gives k≈4.00, confirming consistency. Do not square the radius difference itself; the squared-difference method eliminates the unknown order.",
              "difficulty": 2,
              "tags": ["牛顿环", "曲率半径", "数值填空"],
              "source": "课件原题重解｜S13 PDF p.49"
            },
            {
              "id": "vib-15",
              "type": "single",
              "question": "(a)单缝a=0.10 mm、λ=500 nm、透镜焦距f=1.0 m；(b)未知光第3级次极大与600 nm光第2级次极大重合，按课件半波带近似计算。哪组中央明纹全宽、第一暗纹位置和未知波长正确？",
              "questionEn": "(a) A single slit has a=0.10 mm, λ=500 nm and lens focal length f=1.0 m. (b) The unknown light's third secondary maximum coincides with the second secondary maximum of 600 nm light; use the course approximation. Which set gives central width, first-minimum position and unknown wavelength?",
              "options": [
                {"id":"A","text":"10.0 mm；±5.0 mm；428.6 nm","textEn":"10.0 mm; ±5.0 mm; 428.6 nm"},
                {"id":"B","text":"5.0 mm；±10.0 mm；428.6 nm","textEn":"5.0 mm; ±10.0 mm; 428.6 nm"},
                {"id":"C","text":"10.0 mm；±5.0 mm；840.0 nm","textEn":"10.0 mm; ±5.0 mm; 840.0 nm"},
                {"id":"D","text":"20.0 mm；±10.0 mm；428.6 nm","textEn":"20.0 mm; ±10.0 mm; 428.6 nm"}
              ],
              "answer": ["A"],
              "hint": "第一暗纹用a sinθ=λ；中央全宽为±x₁之间。次极大重合时令两边的(k+½)λ相等。",
              "hintEn": "Use a sinθ=λ for the first minimum; the full central width spans ±x₁. For coincident secondary maxima, equate (k+½)λ.",
              "explanation": "(a)第一暗纹a sinθ₁=λ，小角下x₁=f tanθ₁≈fλ/a=1.0×500×10⁻⁹/(1.0×10⁻⁴)=5.0×10⁻³ m=5.0 mm，所以两侧位置x±1≈±5.0 mm，中央全宽Δx₀=2fλ/a=10.0 mm。(b)课件次极大近似a sinθ=(k+½)λ，同一位置同一缝意味着a sinθ相同，因此(3+½)λx=(2+½)×600 nm，λx=(2.5/3.5)×600=(5/7)×600=428.6 nm。答案A。易错点：中央全宽与第一暗纹距中心的距离差2倍；单缝暗纹条件不要与次极大近似或双缝公式混淆。",
              "explanationEn": "The first minimum satisfies a sinθ₁=λ, so x₁≈fλ/a=5.0 mm and the two first minima are at ±5.0 mm. The full central width is Δx₀=2fλ/a=10.0 mm. Under the stated approximation, coincidence requires (3+½)λx=(2+½)(600 nm), hence λx=(5/7)×600=428.6 nm. Answer A. Keep the factor of two in the full central width and distinguish exact minima from approximate secondary maxima.",
              "difficulty": 3,
              "tags": ["单缝衍射", "中央明纹", "混合来源"],
              "source": "混合来源｜S15 PDF pp.14–20：中央宽度为新编变式，重合题为例题重解"
            },
            {
              "id": "vib-16",
              "type": "numeric",
              "question": "哈勃主镜直径2.4 m，对λ=800 nm红外光的最小分辨角是多少rad？请用科学记数法填写；解析同时比较6.0 m韦布主镜的分辨本领倍率。",
              "questionEn": "The Hubble aperture diameter is 2.4 m. For infrared light λ=800 nm, enter the minimum resolvable angle in radians using scientific notation. The solution also compares resolving power with a 6.0 m Webb aperture.",
              "options": [],
              "answer": "4.07e-7",
              "tolerance": 2e-9,
              "unit": "rad",
              "hint": "圆孔瑞利判据δθmin=1.22λ/D；分辨本领是其倒数。",
              "hintEn": "Use the circular-aperture Rayleigh criterion δθmin=1.22λ/D; resolving power is its reciprocal.",
              "explanation": "δθmin=1.22λ/D=1.22×800×10⁻⁹/2.4=4.0667×10⁻⁷ rad，按三位有效数字填4.07e-7，容差±2×10⁻⁹ rad。分辨本领R=1/δθmin=D/(1.22λ)，同波长下与D成正比，所以RWebb/RHubble=6.0/2.4=2.5倍。易错点：最小分辨角越小表示分辨越好；倍率是2.5而不是(6/2.4)²，也不要把爱里斑直径公式中的2.44误用于角半径。",
              "explanationEn": "Rayleigh's criterion gives δθmin=1.22λ/D=1.22×800×10⁻⁹/2.4=4.0667×10⁻⁷ rad, so enter 4.07e-7. Resolving power is D/(1.22λ), hence at equal wavelength RWebb/RHubble=6.0/2.4=2.5. A smaller angular limit means better resolution; the improvement is linear in aperture, not quadratic.",
              "difficulty": 2,
              "tags": ["圆孔衍射", "瑞利判据", "数值填空"],
              "source": "课件原题重解｜S15 PDF pp.32–33"
            }
          ]
        },
        {
          "id": "electrostatic-field-gauss",
          "title": "静电场与高斯定理",
          "titleEn": "Electrostatic Fields and Gauss's Law",
          "summary": "从点电荷矢量叠加到连续带电体积分，再用对称性和高斯定理处理通量及分区场强。",
          "summaryEn": "Progress from vector superposition of point charges to continuous-charge integration, then use symmetry and Gauss's law for flux and piecewise fields.",
          "keyPoints": [
            {
              "id": "kp-coulomb-dipole",
              "title": "库仑定律与偶极子",
              "titleEn": "Coulomb's Law and Dipoles",
              "formula": "F=k|q₁q₂|/r²；p=qℓ（−q→+q）；远轴E≈2kp/r³",
              "explanation": "库仑定律适用于真空中的静止点电荷，力是矢量且满足牛顿第三定律。偶极子轴线远场需r≫ℓ；精确式E=2kpr/(r²−ℓ²/4)²。",
              "explanationEn": "Coulomb's law applies to stationary point charges in vacuum. Forces are vectors forming third-law pairs. The axial dipole far field requires r≫ℓ; the exact axial expression is E=2kpr/(r²−ℓ²/4)².",
              "mistake": "求大小时用电荷乘积绝对值，方向另判；偶极子中垂线电势可为零但场强不为零。"
            },
            {
              "id": "kp-continuous-charge",
              "title": "连续带电体的微元积分",
              "titleEn": "Integration over Continuous Charge Distributions",
              "formula": "dq=λdl=σdS=ρdV；dE=k dq·r/r³；杆轴E=kQ/[a(a+L)]",
              "explanation": "一般步骤是分割、定方向并分解、积分、检查极限。圆环轴E=kQx/(R²+x²)^(3/2)，U=kQ/√(R²+x²)；圆盘可由同心环积分得到。",
              "explanationEn": "Divide, resolve components, integrate and check limits. For a ring, E=kQx/(R²+x²)^(3/2) and U=kQ/√(R²+x²); a disk is obtained by integrating concentric rings.",
              "mistake": "不能只积场强大小而忽略方向；圆环圆心E=0但U≠0，积分距离和上下限必须随几何变量变化。"
            },
            {
              "id": "kp-gauss-concept",
              "title": "电通量与高斯定理的含义",
              "titleEn": "Meaning of Electric Flux and Gauss's Law",
              "formula": "Φe=∮E·dS=Qenc/ε₀；匀场平面Φ=EScosθ",
              "explanation": "θ是E与面法线的夹角，闭面外法线为正。左侧E由全部内外电荷产生，右侧只计包围净电荷；外部电荷移动可改变局部场而不改变总通量。",
              "explanationEn": "θ is measured from the surface normal, with outward normals for closed surfaces. E includes all charges, whereas Qenc counts only enclosed net charge. An external charge can alter local field without changing total flux.",
              "mistake": "零通量不表示面上E=0；外部电荷不贡献净通量并不等于不影响场。"
            },
            {
              "id": "kp-gauss-symmetry",
              "title": "对称分布的分区场强",
              "titleEn": "Piecewise Fields of Symmetric Distributions",
              "formula": "实心球内E=kQr/R³、外E=kQ/r²；无限非导体平面E=σ/(2ε₀)",
              "explanation": "只有球、无限柱、无限平面等高度对称情形才能把E提出通量积分。内部包围电荷必须按体积或面积比例计算，多板场要逐区矢量叠加。",
              "explanationEn": "Only high symmetry lets E be taken outside the flux integral. Enclosed charge inside a distribution follows volume or area fractions; fields of multiple sheets must be superposed vectorially in each region.",
              "mistake": "不要把球壳内部E=0套到实心球；单个非导体平面与导体表面的σ系数差2倍。"
            }
          ],
          "questions": [
            {
              "id": "em-01",
              "type": "numeric",
              "question": "真空中q₁=+2.0 μC、q₂=−8.0 μC相距0.30 m，取k=9.0×10⁹ N·m²/C²。相互作用力大小是多少N？解析同时给出方向和距离加倍后的力。",
              "questionEn": "In vacuum, q₁=+2.0 μC and q₂=−8.0 μC are 0.30 m apart. Using k=9.0×10⁹ N·m²/C², enter the interaction force magnitude in N. The solution also gives directions and the force after doubling distance.",
              "options": [],
              "answer": "1.60",
              "tolerance": 0.005,
              "unit": "N",
              "hint": "大小使用|q₁q₂|；距离加倍时反平方律给F′=F/4。",
              "hintEn": "Use |q₁q₂| for the magnitude; doubling distance gives F′=F/4 by the inverse-square law.",
              "explanation": "F=k|q₁q₂|/r²=9.0×10⁹×(2.0×10⁻⁶)(8.0×10⁻⁶)/(0.30)²=1.60 N，填1.60。异号电荷相吸，每个电荷受力指向另一个，两力大小相等方向相反。距离加倍为0.60 m时F′=F/4=0.400 N，仍为吸引。易错点：计算大小不要保留负号导致“负的力大小”；若用电荷符号判断方向，必须在矢量式中正确处理位置矢量。",
              "explanationEn": "F=k|q₁q₂|/r²=9.0×10⁹(2.0×10⁻⁶)(8.0×10⁻⁶)/0.30²=1.60 N. The opposite charges attract, so each force points toward the other charge. Doubling distance reduces the magnitude to F/4=0.400 N while preserving attraction. Do not report a negative force magnitude; signs determine direction, while the scalar formula uses absolute values.",
              "difficulty": 1,
              "tags": ["库仑定律", "距离变比", "数值填空"],
              "source": "来自用户课件的改写｜E1 PDF p.4及pp.9–11"
            },
            {
              "id": "em-02",
              "type": "single",
              "question": "电偶极子±q中q=2.0 nC、间距ℓ=4.0 cm，场点在正电荷一侧轴线上，距中心r=20.0 cm。哪组远场近似、精确场强及方向正确？取k=9.0×10⁹ N·m²/C²。",
              "questionEn": "A dipole has q=2.0 nC and separation ℓ=4.0 cm. A point lies on the axis beyond the positive charge, r=20.0 cm from the centre. Which set gives the far-field approximation, exact field and direction?",
              "options": [
                {"id":"A","text":"约180 N/C；精确183.65 N/C；均沿p","textEn":"About 180 N/C; exactly 183.65 N/C; both along p"},
                {"id":"B","text":"约180 N/C；精确176.55 N/C；均与p反向","textEn":"About 180 N/C; exactly 176.55 N/C; both opposite p"},
                {"id":"C","text":"约90 N/C；精确183.65 N/C；均沿p","textEn":"About 90 N/C; exactly 183.65 N/C; both along p"},
                {"id":"D","text":"场强为零；仅电势非零","textEn":"Zero field; only the potential is nonzero"}
              ],
              "answer": ["A"],
              "hint": "先算p=qℓ=8.0×10⁻¹¹ C·m；精确叠加两电荷时用r−ℓ/2和r+ℓ/2。",
              "hintEn": "First compute p=qℓ=8.0×10⁻¹¹ C·m; for the exact sum use distances r−ℓ/2 and r+ℓ/2.",
              "explanation": "p=qℓ=2.0×10⁻⁹×0.040=8.0×10⁻¹¹ C·m，方向−q→+q。远场E≈2kp/r³=2×9.0×10⁹×8.0×10⁻¹¹/(0.20)³=180 N/C。精确式由两电荷场相减：E=kq[1/(r−ℓ/2)²−1/(r+ℓ/2)²]=2kpr/(r²−ℓ²/4)²≈183.65 N/C，远场近似低约2.03%。场点在正电荷一侧，合场沿p，答案A。易错点：r/ℓ=5时近似仍有小误差；中垂线不能直接套轴线公式，且中垂线U=0不代表E=0。",
              "explanationEn": "The dipole moment is p=qℓ=8.0×10⁻¹¹ C·m, directed from negative to positive charge. The far-field estimate is 2kp/r³=180 N/C. Exact superposition gives E=kq[(r−ℓ/2)⁻²−(r+ℓ/2)⁻²]=2kpr/(r²−ℓ²/4)²≈183.65 N/C, about 2.03% higher. Both point along p, so A is correct. Do not transfer axial formulas to the bisector or equate zero potential with zero field.",
              "difficulty": 3,
              "tags": ["电偶极子", "远场近似", "误差检验"],
              "source": "来自用户课件的改写｜E1 PDF pp.22–26；S02 16:05–20:44"
            },
            {
              "id": "em-03",
              "type": "numeric",
              "question": "长L=0.60 m细杆均匀带电，λ=4.0 μC/m。P在杆轴延长线上，距近端a=0.20 m。P点场强大小是多少N/C？取k=9.0×10⁹ N·m²/C²。",
              "questionEn": "A thin rod of length L=0.60 m has uniform λ=4.0 μC/m. Point P lies on its axial extension, a=0.20 m beyond the nearer end. Enter the electric-field magnitude at P in N/C, using k=9.0×10⁹ N·m²/C².",
              "options": [],
              "answer": "1.35e5",
              "tolerance": 100,
              "unit": "N/C",
              "hint": "以元电荷到P的距离s为积分变量，s从a积到a+L。",
              "hintEn": "Use the source-element distance s to P as the integration variable, from a to a+L.",
              "explanation": "各元场同向，dq=λds，dE=kλds/s²，因此E=kλ∫[a→a+L]s⁻²ds=kλ(1/a−1/(a+L))。代入E=9.0×10⁹×4.0×10⁻⁶×(1/0.20−1/0.80)=3.6×10⁴×(5.00−1.25)=1.35×10⁵ N/C，填1.35e5。也可用Q=λL=2.4 μC和E=kQ/[a(a+L)]核对。λ>0时方向沿延长线远离杆。易错点：a是到场点近端的距离，不是到杆中心或远端的距离；换到中垂线时方向不再全同，不能套本题公式。",
              "explanationEn": "All element fields point the same way, so E=kλ∫[a→a+L]s⁻²ds=kλ(1/a−1/(a+L)). Substitution gives E=(9.0×10⁹)(4.0×10⁻⁶)(5.00−1.25)=1.35×10⁵ N/C. Equivalently Q=λL=2.4 μC and E=kQ/[a(a+L)]. For positive λ the field points away from the rod. The distance a is the near-end gap, not the distance to the centre or far end.",
              "difficulty": 2,
              "tags": ["带电杆", "微元积分", "数值填空"],
              "source": "来自用户课件的改写｜E1 PDF pp.27–29；S03微元法"
            },
            {
              "id": "em-04",
              "type": "single",
              "question": "半径R=0.10 m圆环均匀带电Q=6.0 nC，取U∞=0。轴线上x=0.10 m处的场强和电势是哪一组？取k=9.0×10⁹ N·m²/C²。",
              "questionEn": "A ring of radius R=0.10 m carries Q=6.0 nC uniformly, with U∞=0. Which pair gives the electric field and potential at axial distance x=0.10 m?",
              "options": [
                {"id":"A","text":"E≈1.91×10³ N/C，沿+x；U≈382 V","textEn":"E≈1.91×10³ N/C along +x; U≈382 V"},
                {"id":"B","text":"E=0；U≈382 V","textEn":"E=0; U≈382 V"},
                {"id":"C","text":"E≈1.91×10³ N/C，沿+x；U=0","textEn":"E≈1.91×10³ N/C along +x; U=0"},
                {"id":"D","text":"E≈5.40×10³ N/C；U≈540 V","textEn":"E≈5.40×10³ N/C; U≈540 V"}
              ],
              "answer": ["A"],
              "hint": "横向场分量对称抵消，轴分量含因子x/√(R²+x²)；电势则直接标量相加。",
              "hintEn": "Transverse field components cancel; the axial component contains x/√(R²+x²), while potential adds as a scalar.",
              "explanation": "每个dq到P距离均为√(R²+x²)，对称消去横向分量，E=∫k dq/(R²+x²)×x/√(R²+x²)=kQx/(R²+x²)^(3/2)。R=x=0.10 m时E=9.0×10⁹×6.0×10⁻⁹×0.10/(0.020)^(3/2)≈1.91×10³ N/C，正电荷时沿+x。电势U=∫k dq/√(R²+x²)=kQ/√(R²+x²)=54/0.1414≈382 V。答案A。易错点：分母场强是3/2次方而电势是1/2次方；圆心才是E=0、U=kQ/R，不能把该结论移到本题。",
              "explanationEn": "Symmetry cancels transverse components, leaving E=kQx/(R²+x²)^(3/2). With R=x=0.10 m, E≈1.91×10³ N/C along +x. Potential is a scalar sum: U=kQ/√(R²+x²)=54/0.1414≈382 V. Answer A. The field denominator has power 3/2 whereas the potential has power 1/2. At the centre alone, E=0 but U=kQ/R.",
              "difficulty": 2,
              "tags": ["带电圆环", "场强", "电势"],
              "source": "来自用户课件的改写｜E1 PDF pp.34–36；E3 PDF pp.22–24；E4 PDF p.19"
            },
            {
              "id": "em-05",
              "type": "numeric",
              "question": "半径R=0.20 m绝缘圆盘均匀带电σ=4.0 nC/m²，正轴线上x=0.20 m处场强大小是多少N/C？取ε₀=8.85×10⁻¹² F/m。解析同时给出轴线上电势式。",
              "questionEn": "An insulating disk of radius R=0.20 m has uniform σ=4.0 nC/m². Enter the field magnitude at x=0.20 m on its positive axis in N/C, using ε₀=8.85×10⁻¹² F/m. The solution also states the axial potential.",
              "options": [],
              "answer": "66.2",
              "tolerance": 0.2,
              "unit": "N/C",
              "hint": "把圆盘切成半径r、宽dr的环，dq=σ·2πrdr，再使用圆环轴场公式积分。",
              "hintEn": "Divide the disk into rings of radius r and width dr, with dq=σ·2πrdr, then integrate the ring-field expression.",
              "explanation": "dEx=kx·dq/(x²+r²)^(3/2)=[σx/(2ε₀)]·rdr/(x²+r²)^(3/2)。从0到R积分得Ex=σ/(2ε₀)·[1−x/√(x²+R²)]。数值σ/(2ε₀)=4.0×10⁻⁹/(2×8.85×10⁻¹²)=225.99 N/C，括号=1−1/√2=0.292893，所以E=66.2 N/C，方向+x，填66.2。同理U(x)=σ/(2ε₀)·[√(x²+R²)−x]，U(0)=σR/(2ε₀)。易错点：环面积元是2πrdr而非固定半径；R→∞时应回收到无限平面σ/(2ε₀)。",
              "explanationEn": "Integrating ring contributions gives Ex=σ/(2ε₀)[1−x/√(x²+R²)]. Here σ/(2ε₀)=225.99 N/C and the bracket is 1−1/√2=0.292893, hence E=66.2 N/C along +x. The corresponding potential is U(x)=σ/(2ε₀)[√(x²+R²)−x], with U(0)=σR/(2ε₀). Use the variable ring area 2πrdr and check the infinite-plane limit.",
              "difficulty": 3,
              "tags": ["带电圆盘", "积分", "数值填空"],
              "source": "来自用户课件的改写｜E1 PDF pp.37–41；S03 18:52–22:19"
            },
            {
              "id": "em-06",
              "type": "boolean",
              "question": "判断：闭面内净电荷+5.0 nC、面外q=+10.0 nC时初通量为565 N·m²/C；q在面外靠近时总通量不变但面上局部场可改变；q随后进入面内后通量为1.69×10³ N·m²/C。取ε₀=8.85×10⁻¹² F/m。",
              "questionEn": "True or false: a closed surface initially encloses +5.0 nC while q=+10.0 nC is outside, giving flux 565 N·m²/C. If q moves closer but stays outside, total flux is unchanged although local surface fields may change; after q enters, flux is 1.69×10³ N·m²/C.",
              "options": [
                {"id":"true","text":"正确","textEn":"True"},
                {"id":"false","text":"错误","textEn":"False"}
              ],
              "answer": ["true"],
              "hint": "高斯定理左侧用总场，右侧只数包围净电荷；分别计算进入前后的Qenc。",
              "hintEn": "Gauss's law uses total field on the left but only enclosed net charge on the right. Evaluate Qenc before and after entry.",
              "explanation": "初态Qenc=5.0 nC，Φ₀=Qenc/ε₀=5.0×10⁻⁹/(8.85×10⁻¹²)=5.65×10² N·m²/C。q始终在外时Qenc不变，所以总通量不变，但q产生的场会叠加到面上，局部E及其分布可以改变。q进入后Qenc=5.0+10.0=15.0 nC，Φ₁=15.0×10⁻⁹/(8.85×10⁻¹²)=1.69×10³ N·m²/C。三项均正确，故选true。易错点：Φ=0不意味着E=0；外部电荷“不贡献净通量”不等于“不影响场”。",
              "explanationEn": "Initially Φ₀=5.0×10⁻⁹/ε₀=565 N·m²/C. While q remains outside, Qenc and total flux stay fixed, but its field changes local E on the surface. Once q enters, Qenc=15.0 nC and Φ₁=15.0×10⁻⁹/ε₀=1.69×10³ N·m²/C. All three claims are true. Zero or unchanged flux does not imply zero or unchanged local field.",
              "difficulty": 2,
              "tags": ["高斯定理", "外部电荷", "判断"],
              "source": "来自用户课件的改写｜E2 PDF pp.14–17；S04 13:49–15:31"
            },
            {
              "id": "em-07",
              "type": "single",
              "question": "绝缘实心球R=0.30 m，总电荷Q=9.0 nC均匀分布于体积。r₁=0.15 m、r₂=0.60 m处场强及r=R处的连续性检查是哪一组？取k=9.0×10⁹ N·m²/C²。",
              "questionEn": "An insulating solid sphere of R=0.30 m carries Q=9.0 nC uniformly through its volume. Which set gives E at r₁=0.15 m, r₂=0.60 m and the continuity check at r=R?",
              "options": [
                {"id":"A","text":"450 N/C；225 N/C；表面两侧均900 N/C且连续","textEn":"450 N/C; 225 N/C; both surface expressions give 900 N/C and are continuous"},
                {"id":"B","text":"0；225 N/C；表面由0跃变到900 N/C","textEn":"0; 225 N/C; the surface jumps from 0 to 900 N/C"},
                {"id":"C","text":"900 N/C；900 N/C；表面为0","textEn":"900 N/C; 900 N/C; zero at the surface"},
                {"id":"D","text":"450 N/C；900 N/C；表面两侧均450 N/C","textEn":"450 N/C; 900 N/C; both surface expressions give 450 N/C"}
              ],
              "answer": ["A"],
              "hint": "内部Qenc=Q(r/R)³，外部Qenc=Q；分别代入E·4πr²=Qenc/ε₀。",
              "hintEn": "Inside, Qenc=Q(r/R)³; outside, Qenc=Q. Substitute each into E·4πr²=Qenc/ε₀.",
              "explanation": "球对称取同心高斯球面。内部E=kQr/R³，故E(r₁)=kQ×0.15/(0.30)³=81×0.15/0.027=450 N/C；外部E=kQ/r²，故E(r₂)=81/(0.60)²=225 N/C，均径向向外。表面内部极限kQR/R³=kQ/R²=81/0.09=900 N/C，外部式也为900 N/C，因此连续。答案A。易错点：实心球内部不能套用球壳E=0；包围电荷随r³变化，不是始终为Q。",
              "explanationEn": "For a concentric Gaussian sphere, the interior field is E=kQr/R³ and the exterior field is E=kQ/r². Thus E(0.15)=450 N/C and E(0.60)=225 N/C, both outward. At R, the interior expression kQR/R³ and exterior expression kQ/R² both equal 900 N/C, so the field is continuous. Answer A. Do not apply the hollow-shell result E=0 to a uniformly charged solid sphere.",
              "difficulty": 2,
              "tags": ["高斯定理", "实心球", "分区"],
              "source": "来自用户课件的改写｜E2 PDF pp.24–26；S04 21:13–24:54"
            },
            {
              "id": "em-08",
              "type": "single",
              "question": "两无限大非导体平面垂直x轴，左板σ₁=+4.0 nC/m²，右板σ₂=−2.0 nC/m²。取+x向右，左区、两板间、右区的场强矢量依次是哪一组？",
              "questionEn": "Two infinite nonconducting sheets normal to the x-axis have σ₁=+4.0 nC/m² on the left and σ₂=−2.0 nC/m² on the right. Taking +x rightward, which sequence gives E in the left, middle and right regions?",
              "options": [
                {"id":"A","text":"(−113 x̂, +339 x̂, +113 x̂) N/C","textEn":"(−113 x̂, +339 x̂, +113 x̂) N/C"},
                {"id":"B","text":"(+113 x̂, +339 x̂, −113 x̂) N/C","textEn":"(+113 x̂, +339 x̂, −113 x̂) N/C"},
                {"id":"C","text":"(−339 x̂, +113 x̂, +339 x̂) N/C","textEn":"(−339 x̂, +113 x̂, +339 x̂) N/C"},
                {"id":"D","text":"(0, +226 x̂, 0) N/C","textEn":"(0, +226 x̂, 0) N/C"}
              ],
              "answer": ["A"],
              "hint": "每个平面两侧场强大小为|σ|/(2ε₀)，正板背离、负板指向板；逐区画箭头叠加。",
              "hintEn": "Each sheet gives |σ|/(2ε₀), away from a positive sheet and toward a negative one. Draw and add arrows in each region.",
              "explanation": "保留σ符号可写EL=−(σ₁+σ₂)x̂/(2ε₀)，EM=(σ₁−σ₂)x̂/(2ε₀)，ER=(σ₁+σ₂)x̂/(2ε₀)。σ₁+σ₂=2.0 nC/m²，对应2.0×10⁻⁹/(2×8.85×10⁻¹²)=112.99 N/C，所以EL=−112.99x̂、ER=+112.99x̂ N/C。σ₁−σ₂=6.0 nC/m²，对应338.98 N/C，所以EM=+338.98x̂ N/C。四舍五入即A。易错点：不要把σ₁−σ₂与σ₁+σ₂的区域弄反；若换成导体板，电荷会重新分布，不能直接套非导体板总面密度。",
              "explanationEn": "With signed densities, EL=−(σ₁+σ₂)x̂/(2ε₀), EM=(σ₁−σ₂)x̂/(2ε₀), and ER=(σ₁+σ₂)x̂/(2ε₀). Since σ₁+σ₂=2.0 nC/m² gives 112.99 N/C and σ₁−σ₂=6.0 nC/m² gives 338.98 N/C, the sequence is (−113,+339,+113)x̂ N/C. Answer A. Superpose directions region by region rather than memorizing signs; conducting plates require a fresh charge-distribution analysis.",
              "difficulty": 3,
              "tags": ["无限平板", "矢量叠加", "三区域"],
              "source": "来自用户课件的改写｜E2 PDF pp.37–42"
            }
          ]
        },
        {
          "id": "potential-conductors-capacitors",
          "title": "电势、导体与电容",
          "titleEn": "Potential, Conductors and Capacitance",
          "summary": "用电势标量叠加和负梯度求场，结合导体平衡、电荷守恒、电介质分层与固定Q/U条件处理电容能量。",
          "summaryEn": "Use scalar potential superposition and its negative gradient, then combine conductor equilibrium, charge conservation, layered dielectrics and fixed-Q/U constraints for capacitors.",
          "keyPoints": [
            {
              "id": "kp-potential-work",
              "title": "电势叠加与做功",
              "titleEn": "Potential Superposition and Work",
              "formula": "U=kΣqi/ri；UAB=UA−UB；Wfield,A→B=q(UA−UB)=−ΔEp",
              "explanation": "取U∞=0时点电荷电势按标量代数相加。准静态外力做功等于电势能增量，与电场力做功符号相反；移动电荷不计入自身电势。",
              "explanationEn": "With U∞=0, point-charge potentials add algebraically as scalars. Quasistatic external work equals the potential-energy increase and is opposite to field work; exclude the moved charge's self-potential.",
              "mistake": "不要对电势做矢量分解；UAB是UA−UB而非UB−UA，改参考点不改变电势差。"
            },
            {
              "id": "kp-shell-gradient",
              "title": "球面电势与电势梯度",
              "titleEn": "Shell Potential and Potential Gradient",
              "formula": "球面内U=kQ/R、E=0；外U=kQ/r、E=kQ/r²；E=−∇U",
              "explanation": "均匀球面内部等势但不必零势，U在表面连续。已知可微U(x,y,z)时逐分量求偏导并加负号，可得到静电场矢量。",
              "explanationEn": "Inside a uniform shell the potential is constant but not necessarily zero, and U is continuous at the surface. For differentiable U(x,y,z), partial derivatives with a minus sign give the electrostatic field components.",
              "mistake": "E=0不推出U=0；先代入坐标再求导会得到常数零，必须先求符号函数偏导。"
            },
            {
              "id": "kp-conductor-cavity",
              "title": "导体静电平衡与空腔",
              "titleEn": "Conductors in Electrostatic Equilibrium and Cavities",
              "formula": "导体材料内E=0；Qinner=−q；Qouter=Q+q",
              "explanation": "达到平衡后导体为等势体，净电荷分布在表面。空腔内不接触导体的点电荷q使内表面总诱导电荷为−q，再由总电荷守恒求外表面电荷。",
              "explanationEn": "At equilibrium a conductor is equipotential and its net charge resides on surfaces. An isolated point charge q inside a cavity induces total inner-surface charge −q; conservation then determines the outer-surface charge.",
              "mistake": "导体材料内部不等于空腔；空腔有点电荷时空腔场一般非零，内表面总电荷确定不代表分布均匀。"
            },
            {
              "id": "kp-capacitor-dielectric-energy",
              "title": "分层介质、电容与能量约束",
              "titleEn": "Layered Dielectrics, Capacitance and Energy Constraints",
              "formula": "串联层C=ε₀S/Σ(di/εri)；W=Q²/(2C)=CU²/2；插入均匀介质C=εrC₀",
              "explanation": "沿场方向串联的各层D相同而E不同，电压相加。插介质前必须先判固定Q还是固定U：断源时U、W除以εr；接理想电源时Q、W乘以εr。电场能量公式为本资料明确标注的新编补充。",
              "explanationEn": "Series dielectric layers share D but not E, and their voltages add. Before insertion identify fixed Q or fixed U: disconnected gives U,W divided by εr; connected to an ideal source gives Q,W multiplied by εr. The energy formulas are explicitly a new supplement in the source review.",
              "mistake": "不要把串联层当作E相同或把电容直接并联相加；两种电学约束不能都写W′=W/εr。"
            }
          ],
          "questions": [
            {
              "id": "em-09",
              "type": "single",
              "question": "边长a的等边三角形三顶点固定Q、2Q、3Q（Q>0），另一电荷Q从无穷远准静态移到中心O，取U∞=0。原有Uo与外力功是哪一组？",
              "questionEn": "Charges Q, 2Q and 3Q (Q>0) are fixed at the vertices of an equilateral triangle of side a. Another charge Q is brought quasistatically from infinity to centre O, with U∞=0. Which pair gives the original Uo and external work?",
              "options": [
                {"id":"A","text":"Uo=6√3kQ/a；Wext=6√3kQ²/a","textEn":"Uo=6√3kQ/a; Wext=6√3kQ²/a"},
                {"id":"B","text":"Uo=6kQ/a；Wext=6kQ²/a","textEn":"Uo=6kQ/a; Wext=6kQ²/a"},
                {"id":"C","text":"Uo=0；Wext=0","textEn":"Uo=0; Wext=0"},
                {"id":"D","text":"Uo=6√3kQ/a；Wext=−6√3kQ²/a","textEn":"Uo=6√3kQ/a; Wext=−6√3kQ²/a"}
              ],
              "answer": ["A"],
              "hint": "等边三角形中心到每顶点距离r=a/√3；准静态且始末动能为零时Wext=ΔEp。",
              "hintEn": "The centre-to-vertex distance is r=a/√3. With no kinetic-energy change in a quasistatic move, Wext=ΔEp.",
              "explanation": "中心到三个顶点距离均为r=a/√3。电势是标量，Uo=k(Q/r+2Q/r+3Q/r)=6kQ/r=6√3kQ/a。移动电荷不计自身电势，准静态且始末动能均为零，所以Wext=Q(Uo−U∞)=6√3kQ²/a。电场力做功Wfield=−Wext=−6√3kQ²/a。答案A。易错点：不能把三个源电荷的场强矢量方法照搬到电势；题目问外力功而非电场力功，正源电势下移动正电荷需要正的外力功。",
              "explanationEn": "Each vertex is r=a/√3 from O. Scalar addition gives Uo=k(Q+2Q+3Q)/r=6√3kQ/a. For a quasistatic move with zero initial and final kinetic energy, Wext=Q(Uo−U∞)=6√3kQ²/a. The electric field does the negative of this work. Answer A. Do not vector-add potentials or confuse external work with field work.",
              "difficulty": 2,
              "tags": ["电势叠加", "外力做功", "新编题"],
              "source": "新编题｜忠实改写S05 26:05–31:23等边三角形题型，数字与表述重新组织；非教师课件原题"
            },
            {
              "id": "em-10",
              "type": "single",
              "question": "均匀带电薄球面R=0.20 m、Q=4.0 nC，U∞=0。内点r=0.10 m、外点r=0.40 m的(E,U)，以及q₀=2.0 nC从球心移到外点时电场力做功，哪组正确？",
              "questionEn": "A uniformly charged thin shell has R=0.20 m and Q=4.0 nC, with U∞=0. Which set gives (E,U) at r=0.10 m and 0.40 m, plus the field work when q₀=2.0 nC moves from the centre to the outer point?",
              "options": [
                {"id":"A","text":"内(0,180 V)；外(225 N/C,90 V)；Wfield=+1.80×10⁻⁷ J","textEn":"Inside (0,180 V); outside (225 N/C,90 V); Wfield=+1.80×10⁻⁷ J"},
                {"id":"B","text":"内(0,0)；外(225 N/C,90 V)；Wfield=−1.80×10⁻⁷ J","textEn":"Inside (0,0); outside (225 N/C,90 V); Wfield=−1.80×10⁻⁷ J"},
                {"id":"C","text":"内(900 N/C,180 V)；外(90 N/C,225 V)；Wfield=0","textEn":"Inside (900 N/C,180 V); outside (90 N/C,225 V); Wfield=0"},
                {"id":"D","text":"内(0,180 V)；外(225 N/C,90 V)；Wfield=+3.60×10⁻⁷ J","textEn":"Inside (0,180 V); outside (225 N/C,90 V); Wfield=+3.60×10⁻⁷ J"}
              ],
              "answer": ["A"],
              "hint": "内点E=0，但求U要从内点经球面积分到无穷远；做功只用始末电势。",
              "hintEn": "Inside E=0, but U requires integration through the exterior to infinity. Work depends only on initial and final potentials.",
              "explanation": "kQ=9.0×10⁹×4.0×10⁻⁹=36 V·m。内点E=0，Uin=∫[r→R]0dr+∫[R→∞]kQ/s²ds=kQ/R=36/0.20=180 V。外点Eout=kQ/r²=36/0.40²=225 N/C，Uout=kQ/r=36/0.40=90 V。球心到内点均为180 V，所以Wfield=q₀(Ui−Uf)=2.0×10⁻⁹×(180−90)=+1.80×10⁻⁷ J=+0.180 μJ。答案A。易错点：内部E=0不表示U=0；电场力功用Ui−Uf，符号顺序不能反。",
              "explanationEn": "Here kQ=36 V·m. Inside, E=0 but Uin=kQ/R=180 V because the potential integral includes the exterior region. At r=0.40 m, Eout=36/0.40²=225 N/C and Uout=36/0.40=90 V. Therefore Wfield=q₀(Ui−Uf)=2.0×10⁻⁹(180−90)=+1.80×10⁻⁷ J. Answer A. Zero internal field does not mean zero potential, and field work uses initial minus final potential.",
              "difficulty": 3,
              "tags": ["带电球面", "电势", "电场力做功"],
              "source": "来自用户课件的改写｜E3 PDF pp.29–31"
            },
            {
              "id": "em-11",
              "type": "single",
              "question": "真空中静电势U(x,y,z)=3x²y+y²+yz（SI单位）。P(1,2,−1)处场强矢量是哪一项？",
              "questionEn": "In vacuum the electrostatic potential is U(x,y,z)=3x²y+y²+yz in SI units. Which vector is the electric field at P(1,2,−1)?",
              "options": [
                {"id":"A","text":"(−12 x̂−6 ŷ−2 ẑ) V/m","textEn":"(−12 x̂−6 ŷ−2 ẑ) V/m"},
                {"id":"B","text":"(+12 x̂+6 ŷ+2 ẑ) V/m","textEn":"(+12 x̂+6 ŷ+2 ẑ) V/m"},
                {"id":"C","text":"(−6 x̂−12 ŷ−2 ẑ) V/m","textEn":"(−6 x̂−12 ŷ−2 ẑ) V/m"},
                {"id":"D","text":"(−12 x̂−7 ŷ−1 ẑ) V/m","textEn":"(−12 x̂−7 ŷ−1 ẑ) V/m"}
              ],
              "answer": ["A"],
              "hint": "E=−∇U，先分别求∂U/∂x、∂U/∂y、∂U/∂z，再代坐标。",
              "hintEn": "Use E=−∇U. Compute all three symbolic partial derivatives first, then substitute the coordinates.",
              "explanation": "Ex=−∂U/∂x=−6xy；Ey=−∂U/∂y=−(3x²+2y+z)；Ez=−∂U/∂z=−y。代入(1,2,−1)：Ex=−6×1×2=−12，Ey=−(3×1²+2×2−1)=−6，Ez=−2，因此E=(−12x̂−6ŷ−2ẑ) V/m，答案A。易错点：整体有负号；对y求导时x、z视为常量，yz对y的偏导是z；不能先把坐标代入使U变常数再求导。",
              "explanationEn": "The components are Ex=−6xy, Ey=−(3x²+2y+z), and Ez=−y. At (1,2,−1), these become −12, −6 and −2 respectively, so E=(−12x̂−6ŷ−2ẑ) V/m. Answer A. Keep the overall minus sign, treat other variables as constants in each partial derivative, and differentiate before substituting coordinates.",
              "difficulty": 2,
              "tags": ["电势梯度", "偏导数", "矢量"],
              "source": "来自用户课件的改写｜E4 PDF pp.16–18使用同一函数，本文新增求值点"
            },
            {
              "id": "em-12",
              "type": "boolean",
              "question": "判断：孤立导体总电荷Q=+8.0 nC，空腔内不接触放入q=+2.0 nC点电荷。静电平衡时内表面总电荷−2.0 nC、外表面+10.0 nC；导体材料内部E=0且等势，但空腔场一般非零。",
              "questionEn": "True or false: an isolated conductor has total charge Q=+8.0 nC, and a point charge q=+2.0 nC is placed in its cavity without contact. At equilibrium the inner and outer surfaces carry −2.0 nC and +10.0 nC; E=0 and potential is constant within the conducting material, while the cavity field is generally nonzero.",
              "options": [
                {"id":"true","text":"正确","textEn":"True"},
                {"id":"false","text":"错误","textEn":"False"}
              ],
              "answer": ["true"],
              "hint": "在导体材料内部取包围空腔的高斯面，先用E=0推出闭面内总电荷为零。",
              "hintEn": "Take a Gaussian surface within the conducting material around the cavity; E=0 implies zero total enclosed charge.",
              "explanation": "平衡时导体材料内部E=0，故该高斯面通量为零，闭面内q+Qinner=0，Qinner=−q=−2.0 nC。总电荷守恒给Qouter=Q−Qinner=8.0−(−2.0)=+10.0 nC。导体含表面整体等势，但电势不一定为零；空腔内存在自由点电荷，通常E≠0，且q偏心时内表面电荷分布可不均匀。题干全部正确，选true。易错点：把“导体内部”误当成包括空腔，或把内表面总电荷−q误推成处处均匀。",
              "explanationEn": "A Gaussian surface inside the conducting material has zero flux, so q+Qinner=0 and Qinner=−2.0 nC. Charge conservation gives Qouter=Q−Qinner=+10.0 nC. The conductor is equipotential with E=0 in its material, but the cavity generally has nonzero field because it contains q. The statement is true. Total induced inner charge need not be uniformly distributed, especially for an off-centre charge.",
              "difficulty": 2,
              "tags": ["导体空腔", "诱导电荷", "判断"],
              "source": "来自用户课件的改写｜E4 PDF pp.35–41"
            },
            {
              "id": "em-13",
              "type": "numeric",
              "question": "平行板S=100 cm²，沿场方向两层介质：d₁=1.0 mm、εr1=2，d₂=2.0 mm、εr2=4，忽略边缘。总电容是多少pF？取ε₀=8.85×10⁻¹² F/m。解析同时给出接100 V时的Q、各层E和U。",
              "questionEn": "A parallel-plate capacitor has S=100 cm² and two layers along the field: d₁=1.0 mm, εr1=2 and d₂=2.0 mm, εr2=4. Neglect fringing and enter total capacitance in pF. The solution also gives Q, each E and each voltage at 100 V.",
              "options": [],
              "answer": "88.5",
              "tolerance": 0.1,
              "unit": "pF",
              "hint": "两层为串联介质，法向D相同；C=ε₀S/(d₁/εr1+d₂/εr2)。",
              "hintEn": "The layers are in series and share normal D; use C=ε₀S/(d₁/εr1+d₂/εr2).",
              "explanation": "S=100 cm²=0.0100 m²，d₁/εr1+d₂/εr2=0.001/2+0.002/4=0.0010 m。因此C=8.85×10⁻¹²×0.0100/0.0010=8.85×10⁻¹¹ F=88.5 pF，填88.5。接100 V时Q=CU=8.85×10⁻⁹ C=8.85 nC，D=Q/S=8.85×10⁻⁷ C/m²；E₁=D/(2ε₀)=5.00×10⁴ V/m，E₂=D/(4ε₀)=2.50×10⁴ V/m；U₁=E₁d₁=50.0 V，U₂=E₂d₂=50.0 V，总计100 V。易错点：串联层D相同而非E相同，各层电压按di/εri分配，不能把两个电容直接并联相加。",
              "explanationEn": "Convert S=0.0100 m² and compute Σdi/εri=0.001/2+0.002/4=0.0010 m. Thus C=ε₀S/Σdi/εri=8.85×10⁻¹¹ F=88.5 pF. At 100 V, Q=8.85 nC and D=8.85×10⁻⁷ C/m². Then E₁=50.0 kV/m, E₂=25.0 kV/m, U₁=50.0 V and U₂=50.0 V, whose sum checks the applied voltage. Series layers share D, not E; do not add their capacitances as a parallel combination.",
              "difficulty": 3,
              "tags": ["分层介质", "电容", "数值填空"],
              "source": "来自用户课件的改写｜E5 PDF pp.37–39；E6 PDF pp.3–8"
            },
            {
              "id": "em-14",
              "type": "multiple",
              "question": "空气平行板电容器C₀=20.0 pF，充电至U₀=100 V，均匀插入εr=4介质。关于(a)插入前断源与(b)始终接理想电源，下列哪些说法正确？初态Q₀=2.00 nC、W₀=0.100 μJ。",
              "questionEn": "An air capacitor C₀=20.0 pF is charged to U₀=100 V and then fully filled with εr=4 dielectric. Which statements are correct for (a) disconnecting before insertion and (b) keeping an ideal battery connected? Initially Q₀=2.00 nC and W₀=0.100 μJ.",
              "options": [
                {"id":"A","text":"两种情况下插入后C都为80.0 pF","textEn":"In both cases the final capacitance is 80.0 pF"},
                {"id":"B","text":"断源时Q=2.00 nC、U=25.0 V、W=0.0250 μJ","textEn":"Disconnected: Q=2.00 nC, U=25.0 V, W=0.0250 μJ"},
                {"id":"C","text":"接源时Q=8.00 nC、U=100 V、W=0.400 μJ","textEn":"Connected: Q=8.00 nC, U=100 V, W=0.400 μJ"},
                {"id":"D","text":"两种情况下储能都变为W₀/4","textEn":"In both cases stored energy becomes W₀/4"}
              ],
              "answer": ["A","B","C"],
              "hint": "几何相同使两种情况的C变化相同；真正区别是断源固定Q、接源固定U。",
              "hintEn": "The same geometry gives the same capacitance change; the distinction is fixed Q when disconnected and fixed U when connected.",
              "explanation": "介质均匀充满使C=εrC₀=4×20.0=80.0 pF，A正确。断源时Q=Q₀=2.00 nC，U=Q/C=25.0 V=U₀/4，W=Q²/(2C)=W₀/4=0.0250 μJ，B正确。接源时U=100 V不变，Q=CU=80.0 pF×100 V=8.00 nC=4Q₀，W=½CU²=4W₀=0.400 μJ，C正确。因此D错误。易错点：接电源时还有电源与电容器能量交换，不能仅由场能减少推断机械功；先写约束再选W=Q²/(2C)或W=CU²/2最稳。",
              "explanationEn": "The final capacitance is C=4C₀=80.0 pF in both cases. Disconnected, Q stays 2.00 nC, U=Q/C=25.0 V and W=Q²/(2C)=0.0250 μJ. Connected, U stays 100 V, Q=CU=8.00 nC and W=½CU²=0.400 μJ. Thus A, B and C are correct and D is false. Battery energy exchange matters in the connected case; choose the energy formula only after identifying the electrical constraint.",
              "difficulty": 3,
              "tags": ["电场能量", "固定电荷", "固定电压", "新编补充"],
              "source": "新编题｜E5/E6目录仅列电场能量而未展开；依据电容课件并用标准能量公式补充，非课件原题"
            }
          ]
        },
        {
          "id": "steady-magnetic-fields",
          "title": "稳恒磁场与安培环路",
          "titleEn": "Steady Magnetic Fields and Ampère's Law",
          "summary": "处理洛伦兹力圆周运动、毕奥—萨伐尔圆弧模型、磁矩力矩及同轴电缆的分区安培解。",
          "summaryEn": "Handle Lorentz-force circular motion, Biot–Savart arc models, magnetic dipole torque and a piecewise Ampère solution for coaxial cable.",
          "keyPoints": [
            {
              "id": "kp-lorentz-motion",
              "title": "洛伦兹力与匀强磁场运动",
              "titleEn": "Lorentz Force and Motion in Uniform B",
              "formula": "F=q(E+v×B)；R=mv⊥/(|q|B)；T=2πm/(|q|B)",
              "explanation": "纯磁力始终垂直速度，不做功、不改变速率。速度垂直磁场时为圆周运动；有平行分量时为螺旋线，螺距h=v∥T。",
              "explanationEn": "A purely magnetic force is perpendicular to velocity, does no work and leaves speed unchanged. Perpendicular velocity gives circular motion; an additional parallel component gives a helix of pitch h=v∥T.",
              "mistake": "叉积顺序和负电荷方向都会影响力方向；半径使用v⊥，周期在非相对论匀场中与速率无关。"
            },
            {
              "id": "kp-biot-savart-arc",
              "title": "毕奥—萨伐尔定律与圆弧",
              "titleEn": "Biot–Savart Law and Circular Arcs",
              "formula": "dB=μ₀I dℓ×r/(4πr³)；圆心圆弧B=μ₀Iφ/(4πR)；整圆B=μ₀I/(2R)",
              "explanation": "r从电流元指向场点，φ必须用弧度。指向圆心的径向导线段满足dℓ×r=0，对圆心场无贡献；N匝同向叠加乘N。",
              "explanationEn": "The vector r runs from the current element to the field point, and φ must be in radians. Radial leads aimed at the centre have dℓ×r=0 and contribute no centre field; multiply by N for N turns.",
              "mistake": "不要把圆心角以度数直接代入；不要漏掉径向段为零的判断或把带电圆环圆心E=0套到圆电流B。"
            },
            {
              "id": "kp-magnetic-moment",
              "title": "磁矩与磁力矩",
              "titleEn": "Magnetic Moment and Torque",
              "formula": "m=NISn̂；τ=m×B；|τ|=mBsinθ",
              "explanation": "法线由电流右手定则确定，θ是磁矩即法线与B的夹角。匀场中闭合线圈净力为零但力矩可非零，力矩使m趋向B。",
              "explanationEn": "The current's right-hand rule determines the normal. θ is the angle between the magnetic moment (normal) and B. In uniform B a closed coil may have zero net force but nonzero torque aligning m with B.",
              "mistake": "若题给线圈平面与B的夹角α，则θ=90°−α；自身中心场与外加B是两个不同量。"
            },
            {
              "id": "kp-ampere-coax",
              "title": "安培环路与同轴电缆",
              "titleEn": "Ampère's Law and Coaxial Cable",
              "formula": "∮B·dl=μ₀Ienc；实心内柱B=μ₀Ir/(2πa²)；两导体间B=μ₀I/(2πr)",
              "explanation": "稳恒电流且轴对称时取同心圆环路。外管内部需从I中扣除按截面积比例包围的回流，电缆外总包围电流为零。",
              "explanationEn": "For steady axially symmetric current, use a concentric circular loop. Inside the outer tube, subtract the enclosed return current by cross-sectional area fraction; outside the cable the net linked current is zero.",
              "mistake": "内柱内不能直接包围总I；环流为零不表示局部B必为零，各区域边界应检查连续性。"
            }
          ],
          "questions": [
            {
              "id": "em-15",
              "type": "single",
              "question": "质子以v=2.0×10⁶x̂ m/s进入B=0.50ẑ T匀强磁场，忽略其他场。初始磁力方向、轨道半径和周期是哪一组？取mp=1.67×10⁻²⁷ kg、e=1.60×10⁻¹⁹ C。",
              "questionEn": "A proton enters uniform B=0.50ẑ T with v=2.0×10⁶x̂ m/s, with other fields neglected. Which set gives initial force direction, orbital radius and period? Use mp=1.67×10⁻²⁷ kg and e=1.60×10⁻¹⁹ C.",
              "options": [
                {"id":"A","text":"−ŷ；R=4.18 cm；T=0.131 μs","textEn":"−ŷ; R=4.18 cm; T=0.131 μs"},
                {"id":"B","text":"+ŷ；R=4.18 cm；T=0.131 μs","textEn":"+ŷ; R=4.18 cm; T=0.131 μs"},
                {"id":"C","text":"−ŷ；R=8.35 cm；T=0.262 μs","textEn":"−ŷ; R=8.35 cm; T=0.262 μs"},
                {"id":"D","text":"+ẑ；R=4.18 cm；T随速率成正比","textEn":"+ẑ; R=4.18 cm; T proportional to speed"}
              ],
              "answer": ["A"],
              "hint": "先算x̂×ẑ=−ŷ，再用evB=mpv²/R与T=2πR/v。",
              "hintEn": "First evaluate x̂×ẑ=−ŷ, then use evB=mpv²/R and T=2πR/v.",
              "explanation": "正质子受力方向由v×B决定，x̂×ẑ=−ŷ，所以初始力沿−ŷ。纯磁力不做功，速率不变，evB=mpv²/R给R=mpv/(eB)=1.67×10⁻²⁷×2.0×10⁶/(1.60×10⁻¹⁹×0.50)=4.18×10⁻² m=4.18 cm。T=2πR/v=2πmp/(eB)=1.31×10⁻⁷ s=0.131 μs。答案A。易错点：叉积不是x̂×ẑ=+ŷ；该非相对论匀强磁场周期与速率无关，若换电子方向反转且质量也应更换。",
              "explanationEn": "For a proton, v×B gives x̂×ẑ=−ŷ. Magnetic force alone preserves speed, and evB=mpv²/R yields R=mpv/(eB)=4.18×10⁻² m=4.18 cm. The period is T=2πmp/(eB)=1.31×10⁻⁷ s=0.131 μs. Answer A. The cross-product sign matters, and the nonrelativistic period in uniform B is independent of speed.",
              "difficulty": 2,
              "tags": ["洛伦兹力", "圆周运动", "新编题"],
              "source": "新编题｜依据E7 PDF pp.11–13洛伦兹力课件，数值与圆周运动设问为新增"
            },
            {
              "id": "em-16",
              "type": "numeric",
              "question": "导线由两个沿半径指向圆心O的直线段和R=0.10 m半圆弧组成，I=5.0 A，圆弧电流绕O逆时针。O点磁感应强度大小是多少T？取μ₀=4π×10⁻⁷ H/m。",
              "questionEn": "A wire consists of two straight segments directed radially toward centre O and a semicircular arc of R=0.10 m carrying I=5.0 A counterclockwise around O. Enter the magnetic-field magnitude at O in tesla, using μ₀=4π×10⁻⁷ H/m.",
              "options": [],
              "answer": "1.57e-5",
              "tolerance": 2e-8,
              "unit": "T",
              "hint": "径向段对O无贡献；半圆弧φ=π，用B=μ₀Iφ/(4πR)。",
              "hintEn": "Radial segments contribute zero at O; for the semicircle φ=π, use B=μ₀Iφ/(4πR).",
              "explanation": "径向直线段dℓ与r平行，dℓ×r=0，所以只在半圆弧上积分。φ=π，B=μ₀Iφ/(4πR)=μ₀I/(4R)=4π×10⁻⁷×5.0/(4×0.10)=5π×10⁻⁶=1.5708×10⁻⁵ T，填1.57e-5，容差±2×10⁻⁸ T。逆时针电流在圆内产生垂直纸面向外的磁场。易错点：半圆是整圆的一半而非四分之一；角度要用弧度，径向段虽载流但对圆心场严格为零。",
              "explanationEn": "For radial leads, dℓ×r=0, so only the semicircle contributes. With φ=π, B=μ₀Iφ/(4πR)=μ₀I/(4R)=5π×10⁻⁶=1.5708×10⁻⁵ T. Enter 1.57e-5. Counterclockwise current gives B out of the page at O. Use radians and remember that a semicircle contributes half the full-loop centre field.",
              "difficulty": 2,
              "tags": ["毕奥—萨伐尔", "半圆弧", "数值填空"],
              "source": "来自用户课件的改写｜E8 PDF pp.21–23圆弧与组合模型"
            },
            {
              "id": "em-17",
              "type": "single",
              "question": "N=100匝、R=0.050 m的紧密圆线圈载流I=0.20 A，置于B=0.10 T匀强外场，线圈法线与B成60°。磁矩、力矩大小及自身圆心场是哪一组？",
              "questionEn": "A closely wound coil has N=100, R=0.050 m and I=0.20 A in uniform external B=0.10 T. Its normal makes 60° with B. Which set gives magnetic moment, torque magnitude and its own centre field?",
              "options": [
                {"id":"A","text":"m=0.157 A·m²；τ=1.36×10⁻² N·m；Bcentre=0.251 mT","textEn":"m=0.157 A·m²; τ=1.36×10⁻² N·m; Bcentre=0.251 mT"},
                {"id":"B","text":"m=0.0157 A·m²；τ=1.36×10⁻³ N·m；Bcentre=0.0251 mT","textEn":"m=0.0157 A·m²; τ=1.36×10⁻³ N·m; Bcentre=0.0251 mT"},
                {"id":"C","text":"m=0.157 A·m²；τ=0.786×10⁻² N·m；Bcentre=0.10 T","textEn":"m=0.157 A·m²; τ=0.786×10⁻² N·m; Bcentre=0.10 T"},
                {"id":"D","text":"m=0.157 A·m²；τ=1.36×10⁻² N·m；Bcentre=0","textEn":"m=0.157 A·m²; τ=1.36×10⁻² N·m; Bcentre=0"}
              ],
              "answer": ["A"],
              "hint": "m=NπR²I；力矩用法线与B的60°；自身圆心场用Nμ₀I/(2R)，不是外加0.10 T。",
              "hintEn": "Use m=NπR²I and the normal–B angle for torque. The self centre field is Nμ₀I/(2R), not the external 0.10 T.",
              "explanation": "m=NIS=100×0.20×π×(0.050)²=0.0500π=0.157 A·m²，方向沿电流右手定则确定的法线。τ=mBsin60°=0.157×0.10×0.866=1.36×10⁻² N·m，矢量方向m×B并使m趋向B。自身圆心场Bcentre=Nμ₀I/(2R)=100×4π×10⁻⁷×0.20/(2×0.050)=2.51×10⁻⁴ T=0.251 mT，方向与m相同。答案A。易错点：不要把外加场当自身场；若题给的是线圈平面夹角α，需先换成法线角90°−α。",
              "explanationEn": "The moment is m=NIS=100(0.20)π(0.050)²=0.157 A·m² along the right-hand-rule normal. Torque is τ=mBsin60°=1.36×10⁻² N·m, tending to align m with B. The coil's own centre field is Nμ₀I/(2R)=2.51×10⁻⁴ T=0.251 mT along m. Answer A. Keep self-field distinct from external field and convert a plane–field angle to the normal–field angle when needed.",
              "difficulty": 3,
              "tags": ["磁矩", "磁力矩", "圆线圈", "新编题"],
              "source": "新编题｜组合E8 PDF pp.16–20圆电流/磁矩与S07 28:18–29:47力矩题型"
            },
            {
              "id": "em-18",
              "type": "multiple",
              "question": "长同轴电缆内实心柱a=1.0 mm，外管b=2.0 mm、c=3.0 mm，I=6.0 A在内柱均匀流出并在外管截面均匀流回。关于B(r)，下列哪些说法正确？",
              "questionEn": "A long coaxial cable has solid inner radius a=1.0 mm and outer-tube radii b=2.0 mm, c=3.0 mm. Current I=6.0 A flows uniformly outward in the inner conductor and returns uniformly over the outer-tube cross-section. Which statements about B(r) are correct?",
              "options": [
                {"id":"A","text":"r<a时B=μ₀Ir/(2πa²)","textEn":"For r<a, B=μ₀Ir/(2πa²)"},
                {"id":"B","text":"a<r<b时B=μ₀I/(2πr)","textEn":"For a<r<b, B=μ₀I/(2πr)"},
                {"id":"C","text":"r=0.50、1.50、2.50、4.0 mm时大小依次0.300、0.800、0.264、0 mT","textEn":"At r=0.50, 1.50, 2.50, 4.0 mm, the magnitudes are 0.300, 0.800, 0.264, 0 mT"},
                {"id":"D","text":"r>c时仍有B=μ₀I/(2πr)，因为内柱电流始终存在","textEn":"For r>c, B=μ₀I/(2πr) remains because the inner current still exists"}
              ],
              "answer": ["A","B","C"],
              "hint": "取同心圆环路B·2πr=μ₀Ienc；外管内Ienc要扣除面积比例的回流。",
              "hintEn": "Use B·2πr=μ₀Ienc on a concentric circle; inside the outer tube subtract the area-fraction return current.",
              "explanation": "内柱内Ienc=Ir²/a²，故B=μ₀Ir/(2πa²)，A正确；两导体间包全部内柱电流I，B=μ₀I/(2πr)，B正确。外管内Ienc=I−I(r²−b²)/(c²−b²)=I(c²−r²)/(c²−b²)，所以B=μ₀I(c²−r²)/[2πr(c²−b²)]；r>c时Ienc=0，B=0，D错误。代四点依次得3.00×10⁻⁴、8.00×10⁻⁴、2.64×10⁻⁴、0 T，即0.300、0.800、0.264、0 mT，C正确。易错点：先判区域再代式；在a、b、c处相邻式应连续，不能只按是否存在某一股电流判断场。",
              "explanationEn": "Inside the inner conductor, Ienc=Ir²/a², giving A. Between conductors, all inner current is linked, giving B. Within the outer tube, Ienc=I(c²−r²)/(c²−b²), so B=μ₀I(c²−r²)/[2πr(c²−b²)]. Outside, net linked current is zero and B=0, so D is false. Substitution at the four radii gives 0.300, 0.800, 0.264 and 0 mT, confirming C. Check region boundaries and continuity before substituting.",
              "difficulty": 3,
              "tags": ["安培环路", "同轴电缆", "多选"],
              "source": "来自用户课件的改写｜E8 PDF pp.59–60"
            }
          ]
        },
        {
          "id": "electromagnetic-induction",
          "title": "电磁感应与动生电动势",
          "titleEn": "Electromagnetic and Motional Induction",
          "summary": "先积分非均匀磁通再对时间求导，使用楞次定律判向，并由v×B积分求运动导棒电动势。",
          "summaryEn": "Integrate nonuniform flux before time differentiation, use Lenz's law for direction, and integrate v×B for motional emf in a moving rod.",
          "keyPoints": [
            {
              "id": "kp-faraday-lenz",
              "title": "法拉第定律与楞次定律",
              "titleEn": "Faraday's Law and Lenz's Law",
              "formula": "ε=−d(NΦB)/dt；单匝ε=−dΦB/dt",
              "explanation": "先选回路正方向与法线，再求磁通链的时间导数。感应效应反抗磁通的变化：增反、减同；开路可有电动势而无持续感应电流。",
              "explanationEn": "Choose a loop orientation and normal before differentiating flux linkage. Induction opposes changes in flux—opposing an increase and supporting a decrease. An open circuit can have emf without sustained induced current.",
              "mistake": "楞次定律不是总与原磁场相反；平均电动势ΔΦ/Δt与瞬时导数dΦ/dt不可混淆。"
            },
            {
              "id": "kp-nonuniform-flux",
              "title": "长直电流旁的非均匀磁通",
              "titleEn": "Nonuniform Flux near a Straight Current",
              "formula": "B=μ₀I/(2πx)；Φ=μ₀IL₂ln[(R+L₁)/R]/(2π)",
              "explanation": "共面矩形要切成平行导线的窄条dS=L₂dx，先完成空间积分，再对I(t)或几何位置的时间变化求导。",
              "explanationEn": "Divide a coplanar rectangle into strips dS=L₂dx parallel to the wire. Complete the spatial integral first, then differentiate time-dependent current or geometry.",
              "mistake": "不能把B当常量乘面积；对数上下限颠倒会改变符号，N匝还要乘N。"
            },
            {
              "id": "kp-motional-emf",
              "title": "动生电动势与高电势端",
              "titleEn": "Motional Emf and the Higher-Potential End",
              "formula": "εA→B=∫[A→B](v×B)·dl；开路平衡UB−UA=εA→B；正交匀场|ε|=BLv",
              "explanation": "v×B是正电荷单位电荷所受磁力的方向，正电荷被推向哪端，哪端电势较高。非匀场中保留B(x)并逐段积分。",
              "explanationEn": "The direction v×B gives magnetic force per unit positive charge. The end toward which positive charge is pushed becomes higher in potential. In nonuniform B, retain B(x) and integrate.",
              "mistake": "叉积顺序、积分路径和端点电势关系必须一致；B随位置变化时不能直接用全长乘某个B。"
            },
            {
              "id": "kp-induced-e-field",
              "title": "感生电场与统一观点",
              "titleEn": "Induced Electric Field and Unified View",
              "formula": "∮Ei·dl=−dΦB/dt；长螺线管内|Ei|=r|dB/dt|/2，外|Ei|=R²|dB/dt|/(2r)",
              "explanation": "时变磁场产生环流非零的非保守电场，螺线管外即使B=0也可有Ei。一般运动且B变化的回路可对完整Φ(t)求导，或分开计算感生和动生项但避免重复。",
              "explanationEn": "A time-varying B produces a nonconservative circulating electric field. Outside an ideal solenoid, Ei can be nonzero even where B=0. For moving loops in changing B, differentiate total Φ(t) or separate contributions without double counting.",
              "mistake": "不要把感生电场当静电场使用闭合环流为零；没有先定义正方向时不能随意解释公式负号。"
            }
          ],
          "questions": [
            {
              "id": "em-19",
              "type": "single",
              "question": "无限长直导线I(t)=I₀sinωt向上，I₀=2.0 A、ω=100 rad/s。右侧共面单匝矩形L₂=0.50 m、近边R=0.10 m、径向宽L₁=0.20 m。取纸内磁通为正，哪组磁通、电动势和t=0⁺方向正确？",
              "questionEn": "An infinite straight wire carries I(t)=I₀sinωt upward, with I₀=2.0 A and ω=100 rad/s. A coplanar single-turn rectangle to its right has L₂=0.50 m, R=0.10 m and L₁=0.20 m. Taking inward flux as positive, which set gives flux, emf and direction just after t=0?",
              "options": [
                {"id":"A","text":"Φ=(2.20×10⁻⁷ Wb)sin100t；ε=−(22.0 μV)cos100t；t=0⁺逆时针","textEn":"Φ=(2.20×10⁻⁷ Wb)sin100t; ε=−(22.0 μV)cos100t; counterclockwise just after t=0"},
                {"id":"B","text":"Φ=(2.20×10⁻⁷ Wb)cos100t；ε=+(22.0 μV)sin100t；t=0⁺顺时针","textEn":"Φ=(2.20×10⁻⁷ Wb)cos100t; ε=+(22.0 μV)sin100t; clockwise just after t=0"},
                {"id":"C","text":"Φ=(6.00×10⁻⁷ Wb)sin100t；ε=−(60.0 μV)cos100t；t=0⁺逆时针","textEn":"Φ=(6.00×10⁻⁷ Wb)sin100t; ε=−(60.0 μV)cos100t; counterclockwise just after t=0"},
                {"id":"D","text":"磁通恒定；ε=0；无方向问题","textEn":"Constant flux; ε=0; no direction to determine"}
              ],
              "answer": ["A"],
              "hint": "B(x)=μ₀I(t)/(2πx)，窄条dS=L₂dx；积分给ln3，再对sinωt求导。",
              "hintEn": "Use B(x)=μ₀I(t)/(2πx) and strip area dS=L₂dx. Integration gives ln3; then differentiate sinωt.",
              "explanation": "取窄条dΦ=B(x)L₂dx=μ₀I(t)L₂dx/(2πx)，从R到R+L₁积分：Φ=μ₀L₂I₀ln3·sinωt/(2π)。系数=2×10⁻⁷×0.50×2.0×ln3=2.20×10⁻⁷ Wb。再求导ε=−dΦ/dt=−[μ₀L₂I₀ωln3/(2π)]cosωt，幅值=2.20×10⁻⁷×100=2.20×10⁻⁵ V=22.0 μV。t=0⁺向上电流增大，右侧向纸内磁通增加，感应场应向纸外，故线圈电流逆时针。答案A。易错点：必须先空间积分再时间求导；感应场反抗的是增加而非永远与原场反向。",
              "explanationEn": "Strip integration gives Φ=μ₀L₂I₀ln3·sinωt/(2π)=(2.20×10⁻⁷ Wb)sin100t. Differentiation gives ε=−(μ₀L₂I₀ωln3/(2π))cosωt=−(22.0 μV)cos100t. Just after t=0, inward flux on the right increases, so induced current is counterclockwise to produce outward field. Answer A. Integrate over space before differentiating in time; Lenz's law opposes the change, not invariably the original field.",
              "difficulty": 3,
              "tags": ["法拉第定律", "非均匀磁通", "新编题"],
              "source": "新编题｜忠实改写S08 03:28–06:45题型；字幕原图数据不全，几何和数值为明确新设"
            },
            {
              "id": "em-20",
              "type": "numeric",
              "question": "向上I=5.0 A长直导线右侧，径向导棒CD长L=0.20 m，近端C距导线a=0.10 m，以v=3.0 m/s向上运动且始终共面。C、D间动生电动势大小是多少μV？解析同时判断高电势端。",
              "questionEn": "To the right of an upward I=5.0 A long straight wire, radial rod CD has L=0.20 m and near end C at a=0.10 m. It moves upward at v=3.0 m/s while remaining coplanar. Enter the motional-emf magnitude in μV; the solution identifies the higher-potential end.",
              "options": [],
              "answer": "3.30",
              "tolerance": 0.01,
              "unit": "μV",
              "hint": "B(x)=μ₀I/(2πx)，元电动势dε=vB(x)dx；方向先看v×B。",
              "hintEn": "Use B(x)=μ₀I/(2πx) and dε=vB(x)dx. Determine direction from v×B first.",
              "explanation": "导线右侧B向纸内，v向上，所以v×B水平向左，由D指向C，正电荷被推向C，故UC>UD。大小ε=∫[a→a+L]vμ₀I/(2πx)dx=μ₀Ivln[(a+L)/a]/(2π)。代入μ₀/(2π)=2.0×10⁻⁷ H/m，ε=2.0×10⁻⁷×5.0×3.0×ln(0.30/0.10)=3.0×10⁻⁶×ln3=3.2958×10⁻⁶ V=3.30 μV，填3.30。等效电动势方向D→C。易错点：非匀场必须积分ln3而非BLv；速度或电流单独反向都会对调高低电势端。",
              "explanationEn": "On the wire's right, B is into the page and v×B points left from D to C, so positive charge accumulates at C and UC>UD. The magnitude is ε=μ₀Ivln[(a+L)/a]/(2π)=2.0×10⁻⁷×5.0×3.0×ln3=3.2958 μV≈3.30 μV. The equivalent emf points D→C. Because B varies with x, direct use of BLv is invalid; reversing only v or only I reverses the potential ordering.",
              "difficulty": 3,
              "tags": ["动生电动势", "非匀强磁场", "数值填空", "新编题"],
              "source": "新编题｜忠实改写S08 08:47–13:32典型题，数值为新增"
            }
          ]
        },
        {
          "id": "photons-and-matter-waves",
          "title": "黑体、光电效应与物质波",
          "titleEn": "Blackbodies, Photoelectric Effect and Matter Waves",
          "summary": "集中练习黑体倍数、光电截止与遏止电压、光子能量动量及电子和宏观物体的德布罗意波长。",
          "summaryEn": "Practise blackbody scaling, photoelectric threshold and stopping voltage, photon energy and momentum, and de Broglie wavelengths of electrons and macroscopic objects.",
          "keyPoints": [
            {
              "id": "kp-blackbody",
              "title": "黑体辐射两条倍数公式",
              "titleEn": "Two Blackbody Scaling Laws",
              "formula": "M=σT⁴；λmaxT=b",
              "explanation": "M为总辐射出射度，T必须使用开尔文。温度翻倍使M变16倍、峰值波长减半；黑体是理想全吸收体，不是看起来必为黑色。",
              "explanationEn": "M is total radiant exitance and T must be in kelvin. Doubling temperature multiplies M by 16 and halves the peak wavelength. A blackbody is an ideal absorber, not necessarily visibly black.",
              "mistake": "摄氏温度不能直接翻倍后代公式；λmax与T成反比而不是正比。"
            },
            {
              "id": "kp-photoelectric",
              "title": "光电方程与截止条件",
              "titleEn": "Photoelectric Equation and Threshold",
              "formula": "Eγ=hν=hc/λ；Kmax=hν−W；eU₀=Kmax；W=hν₀",
              "explanation": "只有ν>ν₀才有正的最大初动能。固定高于阈值的频率时增大光强会增加饱和光电流，不改变Kmax和U₀；低于阈值时增强光强也不能触发发射。",
              "explanationEn": "Positive maximum kinetic energy requires ν>ν₀. At fixed above-threshold frequency, greater intensity increases saturation current but not Kmax or U₀. Below threshold, greater intensity cannot produce emission.",
              "mistake": "比较的是能量hν与W，不是量纲不同的ν与W；Kmax用eV表示时U₀的伏特数值与之相同，J数值不能照抄为V。"
            },
            {
              "id": "kp-photon-momentum",
              "title": "光子能量与动量",
              "titleEn": "Photon Energy and Momentum",
              "formula": "Eγ=hc/λ；pγ=Eγ/c=h/λ；hc≈1240 eV·nm",
              "explanation": "用1240 eV·nm时波长以nm代入，能量直接得到eV；换J需乘1.602×10⁻¹⁹ J/eV。光子无静质量但具有动量。",
              "explanationEn": "With 1240 eV·nm, insert wavelength in nm to obtain energy directly in eV. Convert to joules using 1.602×10⁻¹⁹ J/eV. A photon has zero rest mass but nonzero momentum.",
              "mistake": "不要对光子使用p=mv；nm换m和eV换J是两次不同单位换算，不能漏掉。"
            },
            {
              "id": "kp-de-broglie",
              "title": "德布罗意波与电子加速",
              "titleEn": "de Broglie Waves and Electron Acceleration",
              "formula": "λ=h/p；非相对论p=mv=√(2mK)；电子由静止加速λ=h/√(2meeU)",
              "explanation": "实物粒子非相对论时由动量求波长。电子经电压U加速先写eU=½mev²；该近似要求初速可忽略且eU≪mec²。宏观物体动量大，波长通常极小。",
              "explanationEn": "For nonrelativistic material particles, wavelength follows from momentum. For an electron accelerated from rest, start with eU=½mev²; this assumes negligible initial speed and eU≪mec². Macroscopic momenta make wavelengths extremely small.",
              "mistake": "光子与有静质量粒子的动量公式不要混用；电子题分母根号内含2、m、e、U全部因子。"
            }
          ],
          "questions": [
            {
              "id": "quantum-01",
              "type": "single",
              "question": "黑体温度由T升至2T，总辐射出射度M与峰值波长λmax分别变为原来的多少倍？",
              "questionEn": "A blackbody's temperature increases from T to 2T. By what factors do its total radiant exitance M and peak wavelength λmax change?",
              "options": [
                {"id":"A","text":"M变为16倍；λmax变为1/2","textEn":"M becomes 16 times as large; λmax becomes 1/2 as large"},
                {"id":"B","text":"M变为2倍；λmax变为2倍","textEn":"M doubles; λmax doubles"},
                {"id":"C","text":"M变为16倍；λmax变为2倍","textEn":"M becomes 16 times as large; λmax doubles"},
                {"id":"D","text":"M变为8倍；λmax不变","textEn":"M becomes 8 times as large; λmax stays unchanged"}
              ],
              "answer": ["A"],
              "hint": "分别使用M∝T⁴和λmaxT=常量。",
              "hintEn": "Use M∝T⁴ and λmaxT=constant separately.",
              "explanation": "由M=σT⁴，M′/M=(2T)⁴/T⁴=16；由λmaxT=b，λ′max(2T)=λmaxT，所以λ′max/λmax=1/2。答案A，即M′=16M、λ′max=λmax/2。易错点：T必须是热力学温度K，若初始给摄氏温度要先转换，不能直接翻倍；两个公式的变化方向不同，升温时总辐射增强而峰值波长变短。",
              "explanationEn": "From M=σT⁴, M′/M=(2T/T)⁴=16. From λmaxT=b, λ′max(2T)=λmaxT, hence λ′max/λmax=1/2. Answer A. Temperatures must be in kelvin before taking ratios. The two trends differ: heating increases total radiant exitance but shifts the spectral peak to shorter wavelength.",
              "difficulty": 1,
              "tags": ["黑体辐射", "斯特藩定律", "维恩位移", "新编题"],
              "source": "新编题｜依据量子字幕00:02:01–00:02:53的两个公式"
            },
            {
              "id": "quantum-02",
              "type": "numeric",
              "question": "金属逸出功W=2.00 eV，用λ=300 nm光照射，取hc=1240 eV·nm。遏止电压U₀是多少V？解析同时给出最大初动能的eV与J数值。",
              "questionEn": "A metal has work function W=2.00 eV and is illuminated by λ=300 nm light, with hc=1240 eV·nm. Enter stopping potential U₀ in volts. The solution also gives maximum kinetic energy in eV and joules.",
              "options": [],
              "answer": "2.133",
              "tolerance": 0.005,
              "unit": "V",
              "hint": "先算Eγ=1240/300 eV，再用Kmax=Eγ−W与eU₀=Kmax。",
              "hintEn": "First compute Eγ=1240/300 eV, then use Kmax=Eγ−W and eU₀=Kmax.",
              "explanation": "光子能量Eγ=hc/λ=1240/300=4.133 eV，大于W=2.00 eV，所以能发生光电效应。Kmax=4.133−2.00=2.133 eV；换成J为2.133×1.602×10⁻¹⁹=3.42×10⁻¹⁹ J。由eU₀=Kmax，当Kmax以eV表示时，U₀的V数值与Kmax的eV数值相同，因此U₀=2.133 V≈2.13 V，填2.133，容差±0.005 V。易错点：不能把3.42×10⁻¹⁹这个J数值直接当成电压；先判断光子能量是否超过逸出功。",
              "explanationEn": "The photon energy is Eγ=1240/300=4.133 eV>W, so emission occurs. Einstein's equation gives Kmax=4.133−2.00=2.133 eV, or 2.133×1.602×10⁻¹⁹=3.42×10⁻¹⁹ J. Since eU₀=Kmax, an energy numerically equal to 2.133 eV corresponds to U₀=2.133 V. The joule value must not be copied as a voltage; check the threshold before calculating.",
              "difficulty": 2,
              "tags": ["光电效应", "遏止电压", "数值填空", "新编题"],
              "source": "新编题｜依据量子字幕00:03:46–00:06:03的实验规律与公式"
            },
            {
              "id": "quantum-03",
              "type": "boolean",
              "question": "判断：固定频率且ν>ν₀时，把入射光强加倍，理想饱和光电流约加倍而Kmax与U₀不变；若ν<ν₀，再大幅增强光强仍不能产生光电子。",
              "questionEn": "True or false: at fixed ν>ν₀, doubling incident intensity approximately doubles ideal saturation current while Kmax and U₀ remain unchanged. If ν<ν₀, even much greater intensity cannot produce photoelectrons.",
              "options": [
                {"id":"true","text":"正确","textEn":"True"},
                {"id":"false","text":"错误","textEn":"False"}
              ],
              "answer": ["true"],
              "hint": "光强改变单位时间光子数，频率决定单个光子能量；分别检查这两个量。",
              "hintEn": "Intensity changes photon arrival rate, whereas frequency determines each photon's energy. Examine these separately.",
              "explanation": "ν>ν₀时每个光子能量hν不变，光强加倍使单位时间入射光子数增多，理想饱和条件下光电子数流也约加倍，所以饱和光电流约加倍。Kmax=hν−W中的hν与W均未变，故Kmax不变，U₀=Kmax/e也不变。ν<ν₀时hν<W，单个光子能量不足，增强光强只是增加低能光子数量，仍无光电发射。因此整句正确，选true。易错点：不要把光强与最大初动能挂钩，也不要写成ν<W这种量纲错误的比较。",
              "explanationEn": "At fixed above-threshold frequency, doubling intensity increases the photon arrival rate and approximately doubles ideal saturation current. Neither hν nor W changes, so Kmax=hν−W and U₀=Kmax/e stay fixed. Below threshold, hν<W for every photon; adding more such photons does not overcome the threshold. The statement is true. Avoid linking intensity to Kmax or comparing quantities with different dimensions.",
              "difficulty": 2,
              "tags": ["光强", "截止频率", "判断"],
              "source": "据量子字幕00:03:46–00:05:17实验规律改写"
            },
            {
              "id": "quantum-04",
              "type": "single",
              "question": "波长500 nm光子的能量（eV、J）与动量大小是哪一组？取h=6.626×10⁻³⁴ J·s、1 eV=1.602×10⁻¹⁹ J。",
              "questionEn": "Which set gives the energy in eV and joules and the momentum of a 500 nm photon? Use h=6.626×10⁻³⁴ J·s and 1 eV=1.602×10⁻¹⁹ J.",
              "options": [
                {"id":"A","text":"2.48 eV；3.97×10⁻¹⁹ J；1.33×10⁻²⁷ kg·m/s","textEn":"2.48 eV; 3.97×10⁻¹⁹ J; 1.33×10⁻²⁷ kg·m/s"},
                {"id":"B","text":"2.48 eV；2.48 J；1.33×10⁻²⁷ kg·m/s","textEn":"2.48 eV; 2.48 J; 1.33×10⁻²⁷ kg·m/s"},
                {"id":"C","text":"4.96 eV；7.94×10⁻¹⁹ J；2.65×10⁻²⁷ kg·m/s","textEn":"4.96 eV; 7.94×10⁻¹⁹ J; 2.65×10⁻²⁷ kg·m/s"},
                {"id":"D","text":"2.48 eV；3.97×10⁻¹⁹ J；动量为零","textEn":"2.48 eV; 3.97×10⁻¹⁹ J; zero momentum"}
              ],
              "answer": ["A"],
              "hint": "用Eγ=1240/λ(nm)求eV，再换J；动量用p=h/λ或E/c。",
              "hintEn": "Use Eγ=1240/λ(nm) for eV and convert to joules; use p=h/λ or E/c for momentum.",
              "explanation": "Eγ=1240/500=2.48 eV；换算Eγ=2.48×1.602×10⁻¹⁹=3.97×10⁻¹⁹ J。动量pγ=h/λ=6.626×10⁻³⁴/(500×10⁻⁹)=1.3252×10⁻²⁷≈1.33×10⁻²⁷ kg·m/s，也可用p=E/c核对。答案A。易错点：eV与J的数值绝不相等；500 nm必须换成500×10⁻⁹ m；光子没有静质量但有动量，不能使用p=mv。",
              "explanationEn": "Eγ=1240/500=2.48 eV, which converts to 2.48×1.602×10⁻¹⁹=3.97×10⁻¹⁹ J. Momentum is pγ=h/λ=6.626×10⁻³⁴/(500×10⁻⁹)=1.33×10⁻²⁷ kg·m/s, also obtainable from E/c. Answer A. Convert both energy and length units correctly; zero rest mass does not imply zero momentum, and p=mv does not apply to photons.",
              "difficulty": 2,
              "tags": ["光子", "动量", "单位换算", "新编题"],
              "source": "新编题｜依据量子字幕00:05:20–00:06:27"
            },
            {
              "id": "quantum-05",
              "type": "numeric",
              "question": "电子由静止经U=100 V电压加速，其德布罗意波长是多少nm？取h=6.626×10⁻³⁴ J·s、me=9.109×10⁻³¹ kg、e=1.602×10⁻¹⁹ C。",
              "questionEn": "An electron is accelerated from rest through U=100 V. Enter its de Broglie wavelength in nm, using h=6.626×10⁻³⁴ J·s, me=9.109×10⁻³¹ kg and e=1.602×10⁻¹⁹ C.",
              "options": [],
              "answer": "0.1226",
              "tolerance": 0.0005,
              "unit": "nm",
              "hint": "不必先求速度：eU=K，p=√(2meK)=√(2meeU)。",
              "hintEn": "Speed need not be computed separately: eU=K and p=√(2meK)=√(2meeU).",
              "explanation": "电场做功转为动能eU=½mev²=K，故p=√(2meeU)。λ=h/p=6.626×10⁻³⁴/√[2×9.109×10⁻³¹×1.602×10⁻¹⁹×100]=1.226×10⁻¹⁰ m=0.1226 nm，填0.1226，容差±0.0005 nm。100 eV远小于电子静能约511 keV，所以非相对论近似合理。易错点：根号内有因子2和U=100；e取元电荷大小，最终从m换nm要乘10⁹，不要误写为1.226 nm。",
              "explanationEn": "The electric work becomes kinetic energy, eU=K, so p=√(2meeU). Thus λ=h/√(2meeU)=6.626×10⁻³⁴/√[2(9.109×10⁻³¹)(1.602×10⁻¹⁹)(100)]=1.226×10⁻¹⁰ m=0.1226 nm. Since 100 eV is far below the electron rest energy of about 511 keV, the nonrelativistic approximation is appropriate. Include every factor under the square root and convert metres to nanometres correctly.",
              "difficulty": 2,
              "tags": ["德布罗意波", "电子加速", "数值填空"],
              "source": "据量子字幕例题00:08:28–00:09:27改写并补全推导；字幕答案约0.123 nm"
            },
            {
              "id": "quantum-06",
              "type": "numeric",
              "question": "质量0.010 kg、速率300 m/s的子弹，其德布罗意波长是多少m？请用科学记数法填写；解析同时说明为何通常看不到波动效应。",
              "questionEn": "A bullet of mass 0.010 kg moves at 300 m/s. Enter its de Broglie wavelength in metres using scientific notation; the solution explains why its wave behaviour is ordinarily invisible.",
              "options": [],
              "answer": "2.21e-34",
              "tolerance": 5e-37,
              "unit": "m",
              "hint": "子弹为非相对论物体，p=mv，λ=h/(mv)。",
              "hintEn": "The bullet is nonrelativistic, so p=mv and λ=h/(mv).",
              "explanation": "子弹速率远小于光速，可用p=mv=0.010×300=3.0 kg·m/s。λ=h/p=6.626×10⁻³⁴/3.0=2.2087×10⁻³⁴ m，按三位有效数字填2.21e-34，容差±5×10⁻³⁷ m。该波长远小于日常物体尺度及可见光波长，因此衍射等波动效应通常无法观察。易错点：分母是动量mv而不是只除质量或速度；宏观物体“波长存在”与“波动效应易观察”是两回事。",
              "explanationEn": "For this nonrelativistic bullet, p=mv=0.010×300=3.0 kg·m/s. Therefore λ=h/p=6.626×10⁻³⁴/3.0=2.2087×10⁻³⁴ m, so enter 2.21e-34. This is extraordinarily small compared with everyday dimensions and visible wavelengths, making diffraction unobservable in ordinary settings. Use the full momentum in the denominator; existence of a wavelength does not imply easily visible wave effects.",
              "difficulty": 1,
              "tags": ["物质波", "宏观物体", "数值填空"],
              "source": "据量子字幕子弹例题00:09:30–00:10:24改写"
            }
          ]
        },
        {
          "id": "square-well-and-bohr",
          "title": "无限深势阱与玻尔模型",
          "titleEn": "Infinite Square Well and Bohr Model",
          "summary": "区分波函数、概率密度和区间概率，完成正弦平方积分，并用玻尔能级计算氢原子跃迁。",
          "summaryEn": "Distinguish wavefunction, probability density and interval probability, integrate squared sine functions, and calculate hydrogen transitions with Bohr energies.",
          "keyPoints": [
            {
              "id": "kp-well-wavefunction",
              "title": "一维无限深势阱定态",
              "titleEn": "Stationary States of a 1D Infinite Well",
              "formula": "ψn=√(2/a)sin(nπx/a)，0<x<a；井外及边界ψ=0；n=1,2,3,…",
              "explanation": "n=1为基态，n=2为第一激发态。定态由确定的量子数n和相应能量标记，本复习只使用空间波函数，不追加未覆盖的含时推导。",
              "explanationEn": "Here n=1 is the ground state and n=2 the first excited state. A stationary state has definite n and energy; this review uses only the spatial wavefunction without adding an uncovered time-dependent derivation.",
              "mistake": "量子数从1开始而非0；n=2不是基态，也不要把不同资料中错乱的cos形式混入本标准井区间。"
            },
            {
              "id": "kp-probability-density",
              "title": "概率密度与零点",
              "titleEn": "Probability Density and Its Zeros",
              "formula": "ρn(x)=|ψn(x)|²=(2/a)sin²(nπx/a)",
              "explanation": "概率密度在一维中的单位是m⁻¹，井内零点满足nπx/a=mπ且0<x<a。一般复波函数必须取模平方，本课程实波函数才可写ψ²。",
              "explanationEn": "In one dimension probability density has units m⁻¹. Interior zeros satisfy nπx/a=mπ with 0<x<a. General complex wavefunctions require squared modulus; ψ² suffices here only because the functions are real.",
              "mistake": "某点的概率密度不是有限区间概率，也不能把2/a直接回答成无量纲概率。"
            },
            {
              "id": "kp-probability-integral",
              "title": "归一化与区间概率积分",
              "titleEn": "Normalization and Interval Probability",
              "formula": "P=∫[x₁→x₂]|ψn|²dx=[x/a−sin(2nπx/a)/(2nπ)]|[x₁→x₂]",
              "explanation": "全空间归一化∫[0→a]|ψn|²dx=1。区间概率用sin²u=(1−cos2u)/2积分，结果必须位于0与1之间；几何长度占比一般不等于概率。",
              "explanationEn": "Normalization requires ∫[0→a]|ψn|²dx=1. Integrate interval probability using sin²u=(1−cos2u)/2. The result must lie between 0 and 1, and generally differs from the geometric length fraction.",
              "mistake": "不要漏积分上下限或微分dx；基态靠近井壁概率密度小，前四分之一区间概率不等于1/4。"
            },
            {
              "id": "kp-bohr-transition",
              "title": "玻尔能级与跃迁",
              "titleEn": "Bohr Levels and Transitions",
              "formula": "rn=n²r₁；En=E₁/n²，E₁=−13.6 eV；hν=|Em−En|；λ=hc/|ΔE|",
              "explanation": "低能级到高能级需要吸收正能量，高能级到低能级辐射光子。n增大时En由负值升高并趋近0，虽然其绝对值减小。",
              "explanationEn": "Upward transitions absorb positive energy and downward transitions emit photons. As n increases, the negative En rises toward zero even though its magnitude decreases.",
              "mistake": "吸收能量应报告正的大小Ef−Ei，不要颠倒始末能级后写负值；hc=1240 eV·nm时能量用eV。"
            }
          ],
          "questions": [
            {
              "id": "quantum-07",
              "type": "numeric",
              "question": "粒子处于宽a的一维无限深势阱基态，出现在0<x<a/4内的概率是多少？填无量纲小数。",
              "questionEn": "A particle is in the ground state of a 1D infinite well of width a. Enter the dimensionless probability of finding it in 0<x<a/4 as a decimal.",
              "options": [],
              "answer": "0.09085",
              "tolerance": 0.0001,
              "unit": "",
              "hint": "基态n=1，P=∫[0→a/4](2/a)sin²(πx/a)dx，不是直接取长度比1/4。",
              "hintEn": "For n=1, P=∫[0→a/4](2/a)sin²(πx/a)dx; it is not simply the length fraction 1/4.",
              "explanation": "基态ψ₁=√(2/a)sin(πx/a)，概率P=∫[0→a/4](2/a)sin²(πx/a)dx。用sin²u=(1−cos2u)/2，P=[x/a−sin(2πx/a)/(2π)]|[0→a/4]。上限x=a/4给x/a=1/4、sin(π/2)=1，下限项为0，所以P=1/4−1/(2π)=0.090845≈0.09085，即9.09%，填0.09085，容差±0.0001。结果小于长度占比0.25，因为基态概率密度在x=0附近小、井中央大。易错点：概率必须积分，单个点的密度不能代替区间概率。",
              "explanationEn": "For ψ₁=√(2/a)sin(πx/a), P=∫[0→a/4](2/a)sin²(πx/a)dx. The antiderivative gives P=[x/a−sin(2πx/a)/(2π)] from 0 to a/4. Since sin(π/2)=1, P=1/4−1/(2π)=0.090845≈0.09085, or 9.09%. It is below 0.25 because the ground-state density is small near the wall and largest near the centre. Probability requires integration over the interval.",
              "difficulty": 3,
              "tags": ["无限深势阱", "概率积分", "数值填空"],
              "source": "据量子字幕例题00:11:40–00:16:04改写，校正积分书写并给出数值"
            },
            {
              "id": "quantum-08",
              "type": "single",
              "question": "一维无限深势阱中粒子处于n=2定态。x=a/4处概率密度及0<x<a内概率密度为零的位置是哪一组？",
              "questionEn": "A particle in a 1D infinite well is in the n=2 stationary state. Which pair gives the probability density at x=a/4 and the interior position where the density vanishes?",
              "options": [
                {"id":"A","text":"ρ₂(a/4)=2/a；内部零点x=a/2","textEn":"ρ₂(a/4)=2/a; interior zero at x=a/2"},
                {"id":"B","text":"ρ₂(a/4)=1/a；内部零点x=a/4","textEn":"ρ₂(a/4)=1/a; interior zero at x=a/4"},
                {"id":"C","text":"ρ₂(a/4)=0；内部无零点","textEn":"ρ₂(a/4)=0; no interior zero"},
                {"id":"D","text":"区间概率为2/a；内部零点仅x=0、a","textEn":"Interval probability is 2/a; zeros occur only at x=0 and a"}
              ],
              "answer": ["A"],
              "hint": "先写ψ₂=√(2/a)sin(2πx/a)，再取模平方；内部零点不包括边界0和a。",
              "hintEn": "Write ψ₂=√(2/a)sin(2πx/a), then take its squared modulus; interior zeros exclude boundaries 0 and a.",
              "explanation": "ψ₂=√(2/a)sin(2πx/a)，所以ρ₂=|ψ₂|²=(2/a)sin²(2πx/a)。在x=a/4，正弦为sin(π/2)=1，因此ρ₂(a/4)=2/a，单位m⁻¹。井内零点满足2πx/a=π，即x=a/2；x=0、a也为零但属于边界，不在0<x<a开区间。答案A。易错点：2/a是概率密度而非“概率为2/a”，有限区间概率还需积分；一般复波函数应写|ψ|²而非简单ψ²。",
              "explanationEn": "For n=2, ρ₂(x)=|ψ₂|²=(2/a)sin²(2πx/a). At x=a/4 the sine is sin(π/2)=1, so ρ₂=2/a with units m⁻¹. The only interior zero satisfies 2πx/a=π, hence x=a/2; boundary zeros at 0 and a are excluded. Answer A. The value 2/a is a density, not an interval probability, which would require integration.",
              "difficulty": 2,
              "tags": ["概率密度", "定态", "新编题"],
              "source": "新编题｜依据量子字幕00:10:44–00:11:26通式；不采用00:16:10–00:17:25严重错乱的第二道势阱例题"
            },
            {
              "id": "quantum-09",
              "type": "single",
              "question": "氢原子电子由n=1跃迁到n=3，需吸收的能量及相应光子波长是哪一组？取E₁=−13.6 eV、hc=1240 eV·nm。",
              "questionEn": "An electron in hydrogen moves from n=1 to n=3. Which pair gives the required absorbed energy and corresponding photon wavelength? Use E₁=−13.6 eV and hc=1240 eV·nm.",
              "options": [
                {"id":"A","text":"12.09 eV；102.6 nm","textEn":"12.09 eV; 102.6 nm"},
                {"id":"B","text":"−12.09 eV；102.6 nm","textEn":"−12.09 eV; 102.6 nm"},
                {"id":"C","text":"1.511 eV；820.6 nm","textEn":"1.511 eV; 820.6 nm"},
                {"id":"D","text":"13.6 eV；91.2 nm","textEn":"13.6 eV; 91.2 nm"}
              ],
              "answer": ["A"],
              "hint": "先分别算Ei=E₁与Ef=E₁/9，再取吸收能量Ef−Ei>0。",
              "hintEn": "Compute Ei=E₁ and Ef=E₁/9 separately, then take the positive absorbed energy Ef−Ei.",
              "explanation": "初态Ei=E₁=−13.6 eV，末态Ef=E₃=−13.6/9=−1.511 eV。向高能级跃迁需吸收能量ΔE=Ef−Ei=−1.511−(−13.6)=12.089 eV≈12.09 eV。吸收光子满足hc/λ=ΔE，所以λ=1240/12.089=102.57 nm≈102.6 nm。答案A。易错点：n增大时能量由−13.6 eV升高到−1.511 eV；题目问“需吸收多少”，应报告正能量大小，不能用Ei−Ef后写−12.09 eV。",
              "explanationEn": "The initial and final energies are Ei=−13.6 eV and Ef=E₃=−13.6/9=−1.511 eV. The upward transition requires ΔE=Ef−Ei=12.089 eV≈12.09 eV. The absorbed photon has λ=hc/ΔE=1240/12.089=102.6 nm. Answer A. Although energy magnitude decreases with n, the negative energy itself rises toward zero; report the positive absorbed-energy magnitude rather than reversing initial and final states.",
              "difficulty": 2,
              "tags": ["玻尔模型", "氢原子跃迁", "新编题"],
              "source": "新编题｜依据量子字幕00:18:08–00:19:46玻尔公式"
            }
          ]
        }
      ]
    }
  ]
};
