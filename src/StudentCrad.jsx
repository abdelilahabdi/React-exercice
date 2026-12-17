import StatusBadge from "./StatusBadge";

export default function StudentCard({name , age , course , score}) {
    return(
        <div>
            <h2>{name}</h2>
            <p>Age : {age}</p>
            <p>Course : {course}</p>
            <p>Score : {score}</p>


            
            {/* <p style={{color : score >= 50 ? "green" : "red"}}>
                {score >= 50 ? "passed" : "failled"}
            </p> */}

            <StatusBadge score={score} /> 

            {/* score lwla hya smya dyal prop li kansifeto w score 2 hya valeur li ste9blenaha men app.jsx */}
                
           
        </div>
    );
}