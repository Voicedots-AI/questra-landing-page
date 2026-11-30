from pathlib import Path
import subprocess

# Each message follows the matching product beat in the approved 180-second cut.
beats = [
    (1, 9, "THE CHALLENGE", "Is this exam ready to go?", "The right questions. The right complexity. The right coverage."),
    (9, 19.5, "THE CHALLENGE", "Approve every paper with confidence", "Check marks, syllabus coverage and academic outcomes before sign-off."),
    (20.7, 30, "THE PLATFORM", "Autonomous question paper generation", "Built for higher education, with accountability at every faculty review level."),
    (30, 39.5, "THE PLATFORM", "From curriculum to final approval", "One workflow to create, review, validate and approve every paper."),
    (41, 49, "MASTER WIZARD", "Set up once with the Master Wizard", "Configure academic structure, import syllabi and establish your question bank."),
    (49, 59.5, "MASTER WIZARD", "Build the blueprint. Set the approval path.", "Define exam rules and configure each review, validation and approval stage."),
    (60.7, 68, "QUESTION INTELLIGENCE", "Generate questions grounded in your syllabus", "Use AI to generate questions for a topic, a unit or an entire subject."),
    (68, 74, "QUESTION INTELLIGENCE", "Bring your existing questions with you", "Import from supported digital sources and apply configurable academic rules."),
    (74, 84.5, "EXAM DESIGN", "Design midterm and end-semester papers", "Build multiple patterns with configurable difficulty, outcomes and Bloom’s levels."),
    (85.7, 94, "PRE-APPROVAL CHECKS", "Check the structure before finalisation", "Verify total marks, question counts, internal choices and duplicates."),
    (94, 102, "PRE-APPROVAL CHECKS", "See where coverage falls short", "Check topic and syllabus coverage, CO/PO mapping and Bloom’s distribution."),
    (102, 109.5, "PRE-APPROVAL CHECKS", "Flag exceptions before sign-off", "Check difficulty balance and blueprint and template adherence."),
    (110.7, 123, "FACULTY GOVERNANCE", "Keep academic decisions with faculty", "Route drafts through role-based review, revisions, validation and approval."),
    (123, 134.5, "FACULTY GOVERNANCE", "Know who approved what", "Track review stages, remarks and sign-off across the approval hierarchy."),
    (135.7, 145, "ROLE-BASED PORTALS", "Give every role the right access", "Separate access for faculty, students, exam controllers and management."),
    (145, 154.5, "INSTITUTIONAL OVERSIGHT", "See what needs attention", "Dynamic dashboards and alerts surface readiness, gaps and pending approvals."),
    (155.7, 169.5, "THE QUESTRA PROMISE", "Curriculum-aware. Faculty-controlled. Institution-governed.", "Turn your curriculum into examination-ready question papers."),
    (170.7, 180, "LIVE DEMO", "REQUEST A 30-MINUTE LIVE DEMO", "See how Questra creates, reviews, validates and approves every paper."),
]

def ass_time(seconds):
    cs = round(seconds * 100)
    return f"{cs // 360000:01}:{cs // 6000 % 60:02}:{cs // 100 % 60:02}.{cs % 100:02}"

header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Head,Segoe UI,43,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: Body,Segoe UI,29,&H00E3D2BF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: Label,Segoe UI,18,&H00CFEF6F,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,2,0,1,0,0,9,0,0,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
assert all(0 <= start < end <= 180 for start,end,*_ in beats)
assert all(a[1] <= b[0] for a,b in zip(beats,beats[1:]))
events = []
for start,end,label,title,detail in beats:
    fade_out = 0 if end == 180 else 220
    for style,x,y,words in (("Head",120,965,title),("Body",122,1022,detail),("Label",1800,974,label)):
        motion = rf"{{\move({x},{y+7},{x},{y},0,300)\fad(220,{fade_out})}}"
        events.append(f"Dialogue: 0,{ass_time(start)},{ass_time(end)},{style},,0,0,0,,{motion}{words}")

out = Path(__file__).resolve().parents[1] / "out"
(out / "questra-sales-messages.ass").write_text(header + "\n".join(events) + "\n", encoding="utf-8")
subprocess.run([
    "ffmpeg", "-hide_banner", "-loglevel", "warning", "-stats_period", "10", "-n",
    "-i", "questra-corporate-film-shubh-1080p.mp4",
    "-vf", "scale=1680:945:flags=lanczos,pad=1920:1080:120:0:color=0x0A192C,drawbox=x=120:y=945:w=1680:h=2:color=0x36D9AE:t=fill,ass=questra-sales-messages.ass",
    "-map", "0:v:0", "-map", "0:a:0", "-map", "0:s:0", "-c:v", "libx264", "-preset", "fast",
    "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "copy", "-c:s", "copy", "-movflags", "+faststart",
    "questra-premium-sales-film-1080p.mp4",
], cwd=out, check=True)
