import axios from "../configs/Axios";

const pagination = async() => {
    const response = await axios.get('/users')

    return response.data.users
}

export { pagination }

