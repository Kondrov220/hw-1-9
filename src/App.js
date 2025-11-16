import './App.css';
import List from './Commponents/SticerList/SticerList';
import { Component } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  padding: 20px;
  font-family: Arial, sans-serif;
`;

const StickerInfo = styled.p`
  font-size: 18px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background: #f9f9f9;
`;

class App extends Component {

  state = {
    texte: ""
  }


    text = (e) => {
        this.setState({texte: e })

    }
 render() {
  return (
    <Container>
      <StickerInfo>sticker: {this.state.texte}</StickerInfo>
      <List text={this.text}/>
    </Container>
  );
}
}
export default App;
