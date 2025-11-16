import { Component } from "react";
import sticer from "../../sticer.json"
import styled from "styled-components";

const StiList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 20px;
  margin: 0;
  list-style: none;
`;

const Item = styled.li`
  padding: 5px;
  border: 1px solid #ddd;
  border-radius: 5px;
  background: white;
`;

const Image = styled.img`
  width: 60px;
  height: 60px;
  cursor: pointer;
  
  &:hover {
    opacity: 0.8;
  }
`;
class List extends Component {




    render(){
        return(
            <StiList> 
                {sticer.map((obj) => {
    return (<Item>
        <Image onClick={() => this.props.text(obj.label)} src={obj.img}/>
    </Item>);
  })}</StiList>
        )
    }
}

export default List