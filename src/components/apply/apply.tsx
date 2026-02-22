import { Link, redirect, useNavigate, useParams } from "react-router-dom";
import "./apply.css"
import CandidateInfoModal from "./candidateInfoModal/candidateInfoModal";
import { ChangeEvent, useState } from "react";
import { Application, applyToJob } from "../../nimble-api/nimble-api";
import { FocusEvent } from "react"
import ApplyInput from "./applyInput/applyInput";

type FormValues = {
  uuid: string
  candidateId: string
  applicationId: string
  repoUrl: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

export default function Apply() {

    const {id, title} = useParams();
    const navigate = useNavigate();
    
    const [form, setForm] = useState<FormValues>({
        uuid: "",
        candidateId: "",
        applicationId: "",
        repoUrl: ""
    });
    const [errors, setErrors] = useState<FormErrors>({})
    const [loading, setLoading] = useState<boolean>(false);
    const [appliedToJob, setAppliedToJob] = useState<boolean>(false);
    const [applySuccess, setApplySuccess] = useState<boolean>(false);

    function fillFormWith(uuid: string, candidateId: string, applicationId: string) {
        setForm(prev => ({
            ...prev,
            uuid,
            candidateId,
            applicationId
        }))
    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target

        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    function handleFocus(e: FocusEvent<HTMLInputElement>) {
        const {name} = e.target; 

        setErrors(prev => {
            const newErrors = { ...prev }
            delete newErrors[name as keyof FormErrors]
            return newErrors
        })

    }

    function handleSubmit(e: { preventDefault: () => void; }) {
        
        e.preventDefault();

        setAppliedToJob(false);

        const validForm = validateForm();

        if (validForm) {

            const jobApplication: Application = {
                uuid: form.uuid,
                jobId: id!.toString(),
                candidateId: form.candidateId,
                applicationId: form.applicationId,
                repoUrl: form.repoUrl
            }

            setLoading(true);
            applyToJob(jobApplication)
            .then(() => {
                setApplySuccess(true);
                //setTimeout(() => {
                //    navigate("/");
                //}, 5000);
            })
            .catch((e) => {
                console.error(e);
                setApplySuccess(false);
            })
            .finally(() => {
                setAppliedToJob(true);
                setLoading(false);
            })
            
        }

    }

    function validateForm() {
        
        const newErrors: FormErrors = {}

        if (!form.uuid.trim()) {
            newErrors.uuid = "UUID is required."
        }

        if  (form.uuid.trim() && !validateUuid(form.uuid)) {
            newErrors.uuid = "UUID must follow a 8-4-4-12 hex format.";
        }

        if (!form.candidateId.trim()) {
            newErrors.candidateId = "Candidate Id is required.";
        }

        if (!form.applicationId.trim()) {
            newErrors.applicationId = "Application Id is required.";
        }

        if (!form.repoUrl.startsWith("https://")) {
            newErrors.repoUrl = "This must be a valid URL."
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    
    }

    // I'm not sure what's the format of the candidate and application ids, but based
    // on the response of the step 2 API call, this one should follow a 8-4-4-4-12 hex format 
    function validateUuid(uuid: string) {

        const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
        
        return uuidRegex.test(uuid);

    }

    return (
        <div className="form-container">
            <Link to="/">
                <p>
                    <span className="link-dark link-offset-2 link-offset-3-hover link-underline-dark return-link">
                        Go back home
                    </span>
                </p>
            </Link>
            <div className="job-info">
                <p className="h2">{title}</p>
                <p className="fs-6 fw-lighter">jobId: {id}</p>
            </div>
            <form noValidate onSubmit={handleSubmit} id="apply-form">
                <p>Complete the following form with your candidate information to apply.</p>
                <ApplyInput label="UUID" name="uuid" type="text" value={form.uuid} placeholder="a1b2c3d4-..." 
                    error={errors.uuid} handleChange={handleChange} handleFocus={handleFocus}/>
                <ApplyInput label="Candidate Id" name="candidateId" type="text" value={form.candidateId} placeholder="a1b2c3d4" 
                    error={errors.candidateId} handleChange={handleChange} handleFocus={handleFocus}/>
                <ApplyInput label="Application Id" name="applicationId" type="text" value={form.applicationId} placeholder="e5f6g7h8" 
                    error={errors.applicationId} handleChange={handleChange} handleFocus={handleFocus}/>
                <ApplyInput label="Repo URL" name="repoUrl" type="url" value={form.repoUrl} placeholder="https://github.com/your-user/your-repo" 
                    error={errors.repoUrl} handleChange={handleChange} handleFocus={handleFocus}/>
            </form>

            <div className="btn-container">
                <button type="button" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
                    I don't know my candidate information!
                </button>
                {
                    !loading
                        ?
                        <button type="submit" form="apply-form" className="btn btn-primary">
                            Submit
                        </button>
                        :
                        <button className="btn btn-primary" type="button" disabled>
                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            Loading...
                        </button>
                }
            </div>
            
            { 
                appliedToJob && applySuccess &&
                <div className="alert alert-success feedback-bar" role="alert">
                    Your application has been submitted. You will now be redirected to the home page.
                </div>
            }      
            { 
                appliedToJob && !applySuccess &&
                <div className="alert alert-danger feedback-bar" role="alert">
                    An error ocurred while submitting your application. Make sure your candidate information is correct.
                </div>
            }      
            <CandidateInfoModal fillFormWith={fillFormWith} />
        </div>
    )
}