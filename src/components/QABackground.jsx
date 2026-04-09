import React, { useEffect, useRef } from 'react';

const QABackground = () => {
  const qaBgRef = useRef();
  const codeRef = useRef();
  const testLogsRef = useRef();
  const passPercentRef = useRef();
  const passBarRef = useRef();
  const failBarRef = useRef();
  const stagesRef = useRef([]);
  const canvasRef = useRef();

  useEffect(() => {
    // QA BG logs
    const logs = [
      "✔ Test Login API - PASS",
      "✔ Validate Dashboard Load - PASS",
      "✖ Checkout Flow - FAIL",
      "GET /api/users 200 OK",
      "POST /api/login 201 CREATED",
      "Running Playwright Test...",
      "✔ UI Elements Visible",
      "✖ Timeout Error - Retry",
      "DB Connection Success",
      "✔ Payment Gateway Test PASS"
    ];

    const createLog = () => {
      const log = document.createElement("div");
      log.classList.add("log");

      const randomText = logs[Math.floor(Math.random() * logs.length)];
      log.innerText = randomText;

      // Assign color class
      if (randomText.includes("PASS")) log.classList.add("pass");
      else if (randomText.includes("FAIL")) log.classList.add("fail");
      else if (randomText.includes("GET") || randomText.includes("POST")) log.classList.add("api");
      else log.classList.add("info");

      log.style.left = Math.random() * 100 + "vw";
      log.style.animationDuration = (5 + Math.random() * 5) + "s";

      qaBgRef.current.appendChild(log);

      setTimeout(() => log.remove(), 10000);
    };

    const interval = setInterval(createLog, 300);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Code typing
    const codeLines = [
      "describe('Login Test', () => {",
      "  it('should login successfully', async () => {",
      "    await page.goto('/login');",
      "    await page.fill('#email', 'test@mail.com');",
      "    await page.fill('#password', '123456');",
      "    await page.click('button');",
      "    await expect(page).toHaveURL('/dashboard');",
      "  });",
      "});"
    ];

    let i = 0;
    let j = 0;

    const typeCode = () => {
      if (i < codeLines.length) {
        if (j < codeLines[i].length) {
          codeRef.current.innerHTML += codeLines[i][j];
          j++;
        } else {
          codeRef.current.innerHTML += "\n";
          i++;
          j = 0;
        }
      }

      setTimeout(typeCode, 30);
    };

    typeCode();
  }, []);

  useEffect(() => {
    // Test logs
    const logs = [
      { text: "Running login.spec.ts", type: "run" },
      { text: "✔ Login Test Passed", type: "pass" },
      { text: "Running checkout.spec.ts", type: "run" },
      { text: "✖ Payment Failed", type: "fail" },
      { text: "✔ Retry Passed", type: "pass" }
    ];

    const addLog = () => {
      const log = logs[Math.floor(Math.random() * logs.length)];

      const el = document.createElement("div");
      el.innerText = log.text;

      el.classList.add(
        log.type === "pass" ? "log-pass" :
        log.type === "fail" ? "log-fail" : "log-run"
      );

      testLogsRef.current.appendChild(el);
      testLogsRef.current.scrollTop = testLogsRef.current.scrollHeight;

      if (testLogsRef.current.children.length > 10) {
        testLogsRef.current.removeChild(testLogsRef.current.firstChild);
      }
    };

    const interval = setInterval(addLog, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Dashboard
    let pass = 0;
    let fail = 0;

    const updateDashboard = () => {
      pass += Math.random() > 0.3 ? 1 : 0;
      fail += Math.random() > 0.7 ? 1 : 0;

      const total = pass + fail;
      const percent = total ? Math.round((pass / total) * 100) : 0;

      passPercentRef.current.innerText = percent + "%";
      passBarRef.current.style.width = percent + "%";
      failBarRef.current.style.width = (100 - percent) + "%";
    };

    const interval = setInterval(updateDashboard, 1500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Pipeline
    let current = 0;

    const runPipeline = () => {
      stagesRef.current.forEach(s => s.classList.remove("active"));

      stagesRef.current[current].classList.add("active");
      current = (current + 1) % stagesRef.current.length;
    };

    const interval = setInterval(runPipeline, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // API Canvas
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let nodes = [];

    for (let i = 0; i < 20; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8";
        ctx.fill();
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = "rgba(56,189,248,0.1)";
          ctx.stroke();
        }
      }

      requestAnimationFrame(draw);
    };
    draw();
  }, []);

  return (
    <>
      <div className="qa-bg" ref={qaBgRef}></div>
      <div className="code-bg">
        <pre id="code" ref={codeRef}></pre>
      </div>
      <div className="qa-system">
        <div className="test-runner">
          <h3>Playwright Runner</h3>
          <div id="testLogs" ref={testLogsRef}></div>
        </div>
        <div className="dashboard">
          <h3>Test Metrics</h3>
          <div className="circle">
            <span id="passPercent" ref={passPercentRef}>0%</span>
          </div>
          <div className="bars">
            <div className="bar pass" id="passBar" ref={passBarRef}></div>
            <div className="bar fail" id="failBar" ref={failBarRef}></div>
          </div>
        </div>
        <div className="pipeline">
          <h3>CI/CD Pipeline</h3>
          <div className="stage" ref={el => stagesRef.current[0] = el}>Build</div>
          <div className="stage" ref={el => stagesRef.current[1] = el}>Test</div>
          <div className="stage" ref={el => stagesRef.current[2] = el}>Deploy</div>
        </div>
      </div>
      <canvas id="apiCanvas" ref={canvasRef}></canvas>
    </>
  );
};

export default QABackground;