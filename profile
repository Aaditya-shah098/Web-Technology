<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User Profile Dashboard</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body {
            background-color: #f0f4f8;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
        }

        /* Decorative background accents matching the template image */
        .dashboard-container {
            position: relative;
            background: #ffffff;
            width: 100%;
            max-width: 1100px;
            padding: 40px 30px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
            display: grid;
            grid-template-columns: 320px 1fr;
            gap: 30px;
            overflow: hidden;
        }

        /* Top-Left Blue Corner Graphic Accent */
        .dashboard-container::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            width: 100px;
            height: 100px;
            background-color: #0056b3;
            clip-path: polygon(0 0, 100% 0, 100% 30px, 30px 30px, 30px 100%, 0 100%);
        }

        /* Bottom-Right Blue Corner Graphic Accent */
        .dashboard-container::after {
            content: "";
            position: absolute;
            bottom: 0;
            right: 0;
            width: 100px;
            height: 100px;
            background-color: #0056b3;
            clip-path: polygon(100% 100%, 0 100%, 0 70px, 70px 70px, 70px 0, 100% 0);
            z-index: 1;
        }

        /* --- LEFT SIDEBAR CONTAINER --- */
        .left-panel {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        /* Profile Card */
        .profile-card {
            background-color: #f8fafc;
            border-radius: 16px;
            padding: 30px 20px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.02);
        }

        .profile-card img {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            object-fit: cover;
            margin-bottom: 15px;
            border: 4px solid #fff;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .profile-card h2 {
            color: #0f3460;
            font-size: 22px;
            margin-bottom: 5px;
        }

        .profile-card p {
            color: #8293a6;
            font-size: 14px;
            margin-bottom: 20px;
        }

        .action-buttons {
            display: flex;
            justify-content: center;
            gap: 12px;
        }

        .btn-follow {
            background-color: #004bbb;
            color: white;
            border: none;
            padding: 10px 24px;
            border-radius: 20px;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.2s;
        }

        .btn-follow:hover {
            background-color: #003688;
        }

        .btn-message {
            background-color: transparent;
            color: #004bbb;
            border: 1px solid #004bbb;
            padding: 10px 24px;
            border-radius: 20px;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.2s;
        }

        .btn-message:hover {
            background-color: rgba(0, 75, 187, 0.05);
        }

        /* Social Links List */
        .social-card {
            background-color: #f8fafc;
            border-radius: 16px;
            padding: 20px;
            list-style: none;
        }

        .social-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 0;
            border-bottom: 1px solid #eef2f5;
            font-size: 14px;
        }

        .social-item:last-child {
            border-bottom: none;
        }

        .social-label {
            display: flex;
            align-items: center;
            gap: 10px;
            color: #4a5568;
            font-weight: 500;
        }

        .social-label i {
            font-size: 18px;
            width: 20px;
            text-align: center;
        }

        .fa-globe { color: #1a73e8; }
        .fa-twitter { color: #1da1f2; }
        .fa-facebook { color: #1877f2; }
        .fa-instagram { color: #e1306c; }

        .social-value {
            color: #a0aec0;
        }

        /* --- RIGHT SIDE CONTENT --- */
        .right-panel {
            display: flex;
            flex-direction: column;
            gap: 25px;
            z-index: 2; /* Sits above the decorative bottom accent */
        }

        /* Info Details Grid Block */
        .info-card {
            background-color: #f8fafc;
            border-radius: 16px;
            padding: 25px 30px;
        }

        .info-row {
            display: grid;
            grid-template-columns: 150px 1fr;
            padding: 14px 0;
            border-bottom: 1px solid #eef2f5;
            align-items: center;
        }

        .info-row:last-child {
            border-bottom: none;
        }

        .info-label {
            color: #4a5568;
            font-weight: 600;
            font-size: 15px;
        }

        .info-value {
            color: #718096;
            font-size: 15px;
        }

        /* Skills/Progress Bars Grid Group */
        .skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 25px;
        }

        .skills-card {
            background-color: #f8fafc;
            border-radius: 16px;
            padding: 25px;
        }

        .skills-card h3 {
            color: #0f3460;
            font-size: 18px;
            margin-bottom: 20px;
        }

        .skill-item {
            margin-bottom: 18px;
        }

        .skill-item:last-child {
            margin-bottom: 0;
        }

        .skill-name {
            font-size: 14px;
            color: #718096;
            margin-bottom: 6px;
        }

        .progress-bar-bg {
            background-color: #e2e8f0;
            height: 6px;
            border-radius: 3px;
            overflow: hidden;
        }

        .progress-fill {
            background-color: #004bbb;
            height: 100%;
            border-radius: 3px;
        }
    </style>
</head>
<body>

    <div class="dashboard-container">
        
        <div class="left-panel">
            <div class="profile-card">
                <img src="https://imgs.search.brave.com/PSPAbkC2jyxq3_J0ujzTnd9YprH1HotdlXuVD-dRQkU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE1/ODI0NDEyMC9waG90/by9jYW5uZXMtZnJh/bmNlLWVsb24tbXVz/ay1hdHRlbmRzLWV4/cGxvcmluZy10aGUt/bmV3LWZyb250aWVy/cy1vZi1pbm5vdmF0/aW9uLW1hcmstcmVh/ZC1pbi5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9MmxLNmF6/bW9ja0hIb01qZlYx/WXRyRDNhN2pUdEJJ/Rnk0YjZmRm9ueUZh/ND0" alt="Profile Picture">
                <h2>Aaditya Shah</h2>
                <p>Placeholder<br><span style="font-size: 12px; color: #a0aec0;">Insert your desired text here.</span></p>
                <div class="action-buttons">
                    <button class="btn-follow">Follow</button>
                    <button class="btn-message">Message</button>
                </div>
            </div>

            <ul class="social-card">
                <li class="social-item">
                    <span class="social-label"><i class="fa-solid fa-globe"></i> Website</span>
                    <span class="social-value">Website</span>
                </li>
                <li class="social-item">
                    <span class="social-label"><i class="fa-brands fa-twitter"></i> Twitter</span>
                    <span class="social-value">Twitter id</span>
                </li>
                <li class="social-item">
                    <span class="social-label"><i class="fa-brands fa-facebook"></i> Facebook</span>
                    <span class="social-value">Facebook id</span>
                </li>
                <li class="social-item">
                    <span class="social-label"><i class="fa-brands fa-instagram"></i> Instagram</span>
                    <span class="social-value">Instagram id</span>
                </li>
            </ul>
        </div>

        <div class="right-panel">
            <div class="info-card">
                <div class="info-row">
                    <div class="info-label">Full Name</div>
                    <div class="info-value">Placeholder Name</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Email</div>
                    <div class="info-value">Placeholder Email</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Phone</div>
                    <div class="info-value">Placeholder Phone</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Mobile</div>
                    <div class="info-value">Placeholder Mobile</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Address</div>
                    <div class="info-value">Placeholder Address</div>
                </div>
            </div>

            <div class="skills-grid">
                <div class="skills-card">
                    <h3>Edit Text Here</h3>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 80%;"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 72%;"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 89%;"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 55%;"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 66%;"></div></div>
                    </div>
                </div>

                <div class="skills-card">
                    <h3>Edit Text Here</h3>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 75%;"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 85%;"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 40%;"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 60%;"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">Placeholder</div>
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 50%;"></div></div>
                    </div>
                </div>
            </div>
        </div>

    </div>

</body>
</html>
</body>
</html>
