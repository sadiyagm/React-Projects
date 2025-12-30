
export default passwordStrenghtIndicator = ({ password = "" }) => {


    const passwordstrength = () => {
        let strength = password.length;

        if (strength < 0) {
            return ""
        }
        else if (strength < 4) {
            return "very weak"
        }
        else if (strength < 8) {
            return "poor"
        }
        else if (strength < 12) {
            return "medium"
        }
        else if (strength < 16) {
            return "strong"
        }
        else {
            return "very strong"
        }
    }


}
