import logo from './logo.svg';
import './App.css';
import StudentCard from './components/studentcard';
import StudentDetails from './components/studentdetail';
const student = {
  name: "Khuzema",
  age: 21,
  grades: { math: 85, science: 90, english: 78 },
};

function AvgMarks(props){
 const math_marks = props.student.grades.math
   const  science_marks = props.student.grades.science
 const    english_marks = props.student.grades.english

  const   avg_marks=(math_marks+science_marks+english_marks)/3
  return(
    <>
     <p>Average Marks: {avg_marks}</p>
   </>
  )
}
function App() {
  return (
    <div style={styles.appContainer}>
      <StudentCard student={student} />
      <StudentDetails grades={student.grades} />
      <AvgMarks student={student}/>
    </div>
  );
}

const styles = {
  appContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "#e9ecef",
    minHeight: "100vh",
    paddingTop: "30px",
  },
};

export default App;