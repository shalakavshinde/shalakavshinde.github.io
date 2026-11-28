// Stony Brook University and Indian Institute of Science logos (vertical).
export default function EducationLogosIllustration({ className = "" }: { className?: string }) {
  return (
    <svg className={className} overflow="visible" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 599" fill="none" role="img" aria-label="Stony Brook University and Indian Institute of Science">
    <image x="78.0" y="24" width="180" height="180" href={`${import.meta.env.BASE_URL}credibility/sbu-navy.png`}/>
    <text x="168" y="238" fontFamily="inherit" fontSize="17" fontWeight="700" fill="#8A6D12" textAnchor="middle">Stony Brook University</text>
    <text x="168" y="256" fontFamily="inherit" fontSize="11" fontWeight="600" fill="#1e3a8a" fillOpacity="0.65" textAnchor="middle" letterSpacing="0.4">State University of New York, USA</text>
    <path d="M168 278V322" stroke="#1e3a8a" strokeOpacity="0.45" strokeDasharray="14 4 2 4"/>
    <circle cx="168" cy="300.0" r="4.5" fill="#FFFFFF" stroke="#C9A227" strokeWidth="1.4"/>
    <image x="70.0" y="344" width="196" height="183" href={`${import.meta.env.BASE_URL}credibility/iisc-navy.png`}/>
    <text x="168" y="561" fontFamily="inherit" fontSize="17" fontWeight="700" fill="#8A6D12" textAnchor="middle">Indian Institute of Science</text>
    <text x="168" y="579" fontFamily="inherit" fontSize="11" fontWeight="600" fill="#1e3a8a" fillOpacity="0.65" textAnchor="middle" letterSpacing="0.4">Bengaluru, India</text>
    </svg>
  );
}
