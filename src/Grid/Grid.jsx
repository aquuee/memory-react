import "./Grid.css"
import Card from "../Card/Card.jsx"

export default function Grid(){
    return(
        <div className="container">
            <Card src="/img/1.jpg" alt="кошка1"/>
            <Card src="/img/2.jpg" alt="кошка2"/>
            <Card src="/img/3.jpg" alt="кошка3"/>
        </div>
    )
}