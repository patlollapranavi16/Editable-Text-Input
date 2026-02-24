import styled from 'styled-components'

export const AppContainer = styled.div`
   display: flex;
   flex-direction: column;
   justify-content: center;
   align-items: center;
   background-color: #f5d8fe;
   height: 100vh;`

export const CardContainer = styled.div`
   display: flex;
   flex-direction: column;
   justify-content: center;
   align-items: center;
   text-align: center;
   padding: 20px;
   height: 200px;
   border-radius: 10px;
   background-color: #ffffff;`
export const Heading = styled.h1`
   color: #0000000;
   font-size: 14px;
   font-family:'Roboto';`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`

export const Paragraph = styled.p`
  font-size: 15px;
  font-family:'Roboto';
  padding-right: 10px;
`

export const Input = styled.input`
  height: 30px;
  width: 250px;
  outline: none;
  margin-right: 20px;
  padding: 20px;
`

export const Button = styled.button`
  background-color: #d946ef;
  color: #ffffff;
  height: 30px;
  width: 55px;
  font-size: 13px;
  font-family:'Roboto';
  cursor: pointer;
  border-width: 0px;
`
