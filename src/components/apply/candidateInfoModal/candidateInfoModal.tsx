import { useRef, useState } from "react";
import "./candidateInfoModal.css";
import { Candidate, getCandidateByEmail } from "../../../nimble-api/nimble-api";

type Props = {
    fillFormWith: (uuid: string, candidateId: string) => void;
}

export default function CandidateInfoModal({fillFormWith}: Props) {

    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const [email, setEmail] = useState<string>("");

    function handleSubmit() {

        const validForm = validateForm();

        if (validForm) {
            getCandidateByEmail(email)
            .then((can: Candidate) => {
                fillFormWith(can.uuid, can.candidateId);
                closeButtonRef.current?.click();
                }    
            )
            .catch((err: Error) => {
                console.error(err.message)
            });
        }

    }

    function validateForm() {
        return true;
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
                        <div className="modal-body">
                            <p>You can easily obtain you candidate information by submiting your email and get the form autofilled.</p>
                            <div className="input-group mb-3">
                                <span className="input-group-text">@</span>
                                <input onChange={(e) => setEmail(e.target.value)} 
                                type="text" className="form-control" name="email" placeholder="jane.doe@example.com" />
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button ref={closeButtonRef} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button onClick={handleSubmit} type="button" className="btn btn-primary">Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}