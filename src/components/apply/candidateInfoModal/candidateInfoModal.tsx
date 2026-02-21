import { useRef, useState } from "react";
import "./candidateInfoModal.css";
import { Candidate, getCandidateByEmail } from "../../../nimble-api/nimble-api";

type Props = {
    fillFormWith: (uuid: string, candidateId: string, applicationId: string) => void;
}

export default function CandidateInfoModal({fillFormWith}: Props) {

    const closeButtonRef = useRef<HTMLButtonElement>(null);

    const [email, setEmail] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [invalidEmailError, setInvalidEmailError] = useState<boolean>(false);
    const [emailNotFoundError, setEmailNotFoundError] = useState<boolean>(false);

    function handleSubmit(e: { preventDefault: () => void; }) {

        e.preventDefault();

        const validForm = validateForm();

        if (validForm) {
            setLoading(true);
            getCandidateByEmail(email)
            .then((can: Candidate) => {
                fillFormWith(can.uuid, can.candidateId, can.applicationId);
                closeButtonRef.current?.click();
                }    
            )
            .catch((err: Error) => {
                console.error(err.message)
                setEmailNotFoundError(true);
            })
            .finally(() => {
                setLoading(false);
            });
        }

    }

    function handleClose() {
        setEmail("");
        resetValidations();
    }

    function validateForm() {

        if (!email.includes("@")) { //  dummy email validation
            setInvalidEmailError(true);
            return false;
        }

        return true;
    }

    function resetValidations() {
        setInvalidEmailError(false);
        setEmailNotFoundError(false);
    }

    return (
        <>
            <button type="button" className="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
                I don't know my candidate information!
            </button>

            <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="staticBackdropLabel">Get your data</h1>
                        </div>

                        <form noValidate onSubmit={handleSubmit}>

                            <div className="modal-body">
                                <p>You can easily obtain you candidate information by submiting your email and get the form autofilled.</p>
                                <div className="input-group mb-3">
                                    <span className="input-group-text">@</span>
                                    <input onChange={(e) => setEmail(e.target.value)}
                                        onFocus={resetValidations}
                                        value={email}
                                        type="email" className={`form-control ${invalidEmailError || emailNotFoundError ? "is-invalid" : ""}`} 
                                        name="email" placeholder="jane.doe@example.com" />
                                    {
                                       invalidEmailError && <div className="invalid-feedback">Provide a valid email.</div>
                                    }
                                    {
                                        emailNotFoundError && <div className="invalid-feedback">No candidate was found with the given email adress.</div>
                                    }

                                </div>
                            </div>

                            <div className="modal-footer">
                                <button ref={closeButtonRef} onClick={handleClose} type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                                    Close
                                </button>
                                {
                                    !loading
                                        ?
                                        <button type="submit" className="btn btn-primary">
                                            Submit
                                        </button>
                                        :
                                        <button className="btn btn-primary" type="button" disabled>
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                            Loading...
                                        </button>
                                }
                            </div>

                        </form>
                        
                    </div>
                </div>
            </div>
        </>
    )
}