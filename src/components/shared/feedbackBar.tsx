import "./feedbackBar.css";


type Props = {
    show: boolean;
    success: boolean;
    text: string;
}



export default function FeedbackBar({show, success, text}: Props) {
    return (
        <>
            {show &&
                <div className={`alert ${success ? "alert-success" : "alert-danger"} feedback-bar`} role="alert">
                    {text}
                </div>
            }
        </>
    )
}