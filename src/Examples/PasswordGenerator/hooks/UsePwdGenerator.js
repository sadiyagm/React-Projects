import { useState } from "react";

const UsePwdGenerator = () => {
    //1.hooks
    const [password, setpassword] = useState("")
    const [error, setError] = useState("")
    //2.func
    const generatepass = (checkboxData,length) => {
        let charset = ''
        let generatepassword = ""
        const selectedOption = checkboxData.filter((checkbox) => checkbox.state == true)

        if(selectedOption.length==0){
            setError('please select one option');
            return 
        }

        selectedOption.forEach((options) => {

            switch (options.title) {
                case "Generate uppercase":
                    charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
                    break;
                case "Generate LowerCase":
                    charset += "abcdfeghijklmnopqrstuvwxyz"
                    break;
                case "Generate NUmbers":
                    charset += "1234567890";
                    break;

                case "Generate Special Char":
                    charset += "!@#$%&"
                    break;
                default:
                    break;
            }
            
        });

        for(let i=0;i<length;i++){
            let randomidx = Math.floor(Math.random().charset.length)
             generatepassword +=charset[randomidx]
        }

        setpassword(generatepassword)
        setError("")

        //return
       
    }
    return { password, error, generatepass }
}

export default UsePwdGenerator;
