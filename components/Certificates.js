import VerifiedIcon from "@mui/icons-material/Verified";

export default function Certificates() {
  return (
    <section className="bg-soft section-tight">
      <div className="wrap">
        <div className="section-head center" style={{ marginBottom: "32px" }}>
          <div className="eyebrow" style={{ justifyContent: "center" }}>Credentials</div>
          <h2 style={{ fontSize: "26px" }}>Professional Certifications.</h2>
          <p>Formal training that backs the engineering behind Neuroculas.</p>
        </div>

        <div className="cert-grid">
          <div className="cert-card">
            <div className="cert-preview">
              <img src="/assets/certificate-csharp.jpg" alt="C#.NET Training Certificate" />
            </div>
            <div className="cert-meta">
              <div>
                <h4>C#.NET Training</h4>
                <div className="org">
                  Institute of Information &amp; Communication Technology (IICT), CUET
                </div>
                <div className="date">
                  Issued 24 Jun 2026 · EDGE Project, Bangladesh Computer Council, ICT Division
                </div>
                <div className="serial">Serial No.: EDGE-DSTS-119-11476-00014</div>
              </div>
              <span className="cert-verify-badge">
                <VerifiedIcon />
                Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
