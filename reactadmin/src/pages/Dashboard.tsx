import { useEffect } from "react"
// import { useToast } from "../contexts/ToastContext"
import type { RootState } from "../redux/Store"
import { useSelector } from "react-redux"
import { useShowToast } from "../helpers/MyHelper"

const Dashboard = () => {
    // const { showError } = useToast()
    const { showToast } = useShowToast();

    const { message, type } = useSelector((state: RootState) => state.toast)

    useEffect(() => {
        // Sử dụng context
        // showError('Đăng nhập vào hệ thống thành công!');

        // Sử dụng redux
        showToast(message, type)

    }, [message, type])

    return (

        <>
            <div>
                Đây là trang Dashboard
            </div>
        </>
    )
}

export default Dashboard