import "./loadingIcon.css";

type Props = {
    show: boolean;
}

export default function LoadingIcon({show}: Props) {
    return (
        <>
            {
                show &&
                <div className="text-center">
                    <div className="spinner-border loading-icon" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            }
        </>
    )
}