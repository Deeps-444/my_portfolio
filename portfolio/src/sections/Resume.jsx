// The PDF must live in the project-root "public" folder:  portfolio/public/deepti_resume.pdf
const PDF = `${import.meta.env.BASE_URL}deepti_resume.pdf`

export default function Resume() {
  return (
    <div className="resume-viewer">
      <div className="resume-actions">
        <a className="btn" href={PDF} target="_blank" rel="noopener noreferrer">Open PDF</a>
        <a className="btn" href={PDF} download="Deepti_Pal_Resume.pdf">Download Resume</a>
      </div>
      <iframe className="resume-frame" src={PDF} title="Deepti Pal resume" />
      <p className="mute small">If the PDF doesn’t show on your device, use Open PDF.</p>
    </div>
  )
}
