import styles from "./Button.module.css"
import styled from 'styled-components'

function Button({buttonText,handleClick}){

    const StyledButton = styled.button`
    background-color:#ffd815;
    color:black;
    
    `;


    function displayText(){
        return buttonText?buttonText:"AmazonButton"
    }
  
    let isLoggedin = true
    if(isLoggedin){
        return <StyledButton className={styles.amazon} onClick={handleClick} 
        >{displayText()}</StyledButton>
    }else{
        return <p> Please login to view Button</p>
    }

}
export function ButtonNew(){
    return <>Empty Button</>
}
export default Button