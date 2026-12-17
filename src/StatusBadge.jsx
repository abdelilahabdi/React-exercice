export default function StatusBadge({score}) { // 3lach derna hna dik ({score})
   return (
    <p style={{color : score >= 50 ? "green" : "red"}}>
        {score >= 50 ? "passed" : "failled"}
    </p>
   );
}