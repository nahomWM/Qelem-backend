import React from 'react'

const ProgressMarks = ({filteredCourses}) => {
  return (
    <div>
      {filteredCourses.map(course => (
        <div key={course.id} className="col-12 mb-3" >
        <div className="card  h-100" style={{border: "2px solid #0b4e4ecb"}}>
            <div className="card-body" >
            

            <h5 className="my-3">{course.course_name} : Mark</h5>
            <div className="container my-4">
                <table className="table table-bordered">
                <thead className="table-dark">
                    <tr>
                    <th>Type</th>
                    {course.terms?.map((term, index) => (
                        <th key={index}>{term}</th>
                    ))}
                    </tr>
                </thead>
                <tbody>
                    {course.marks &&
                    Object.keys(course.marks).map((type, i) => (
                        <tr key={i}>
                        <td>{type}</td>
                        {Array.isArray(course.marks[type])
                            ? course.marks[type].map((score, j) => <td key={j}>{score}</td>)
                            : course.terms?.map(() => <td key={Math.random()}>N/A</td>)}
                        </tr>
                    ))}
                </tbody>
                </table>
            </div>
            </div>
        </div>
        </div>
    ))}
    </div>
  )
}

export default ProgressMarks
