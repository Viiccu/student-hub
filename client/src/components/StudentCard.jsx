import LikeButton from "./LikeButton";
import { useState } from "react";
import Card from "./Card";
import Badge from "./Badge";

function StudentCard({student, onDelete, onHandleEnrolled}){

    return (
        <Card title={student.name}>
            <h3>{student.name} {student.grade < 50 && <span className="badge_negative">At risk</span>}</h3>
            <p>Age: {student.age}</p>
            <p>Grade: {student.grade}</p> 
            <button onClick={onHandleEnrolled}>Toggle enrolled</button>
            {student.enrolled ? <Badge>Enrolled</Badge> : <Badge variant="warning">Not Enrolled</Badge> }
            <LikeButton className="btn-small"/>
            <button onClick={onDelete} className="btn-small danger">Delete student</button>
        </Card>
    );
}

export default StudentCard;