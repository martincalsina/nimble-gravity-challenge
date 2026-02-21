import { Link, useParams } from "react-router-dom";
import "./apply.css"
import CandidateInfoModal from "./candidateInfoModal/candidateInfoModal";
import { ChangeEvent, useState } from "react";
import { Application, applyToJob } from "../../nimble-api/nimble-api";
import { FocusEvent } from "react"

type FormValues = {
  uuid: string
  candidateId: string
  applicationId: string
  repoUrl: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

export default function Apply() {

    const {id, title} = useParams();
    
    const [form, setForm] = useState<FormValues>({
        uuid: "",
        candidateId: "",
        applicationId: "",
        repoUrl: ""
    });

    const [errors, setErrors] = useState<FormErrors>({})
    const jobId = id?.toString();
    
    const [loading, setLoading] = useState<boolean>(false);
    const [appliedToJob, setAppliedToJob] = useState<boolean>(false);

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

        const validForm = validateForm();

        if (validForm) {

            const jobApplication: Application = {
                uuid: form.uuid,
                jobId: jobId!,
                candidateId: form.candidateId,
                applicationId: form.applicationId,
                repoUrl: form.repoUrl
            }

            setLoading(true);

            applyToJob(jobApplication)
            .then(() => {
                setAppliedToJob(true);
            })
            .catch((e) => {
                console.error(e);

            })
            .finally(() => {
                setLoading(false);
            })
            
        }

    }

    function validateForm() {
        
        const newErrors: FormErrors = {}

        if (!form.uuid.trim()) {
            newErrors.uuid = "UUID is required."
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

    return (
        <div className="form-container">
            <Link to="/">
                <p className="link-dark link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-75-hover">
                    Go back home
                </p>
            </Link>
            <div className="job-info">
                <p className="h2">{title}</p>
                <p className="fs-6 fw-lighter">jobId: {id}</p>
            </div>
            <form noValidate onSubmit={handleSubmit} id="apply-form">
                <p>Complete the following form with your candidate information to apply.</p>
                <div className="input-group mb-3">
                    <span className="input-group-text">UUID</span>
                    <input 
                    onChange={handleChange} 
                    onFocus={handleFocus}
                    value={form.uuid}
                    type="text" className={`form-control ${errors.uuid ? 'is-invalid' : ''}`} 
                    name="uuid" placeholder="a1b2c3d4-..." required/>
                    {
                        errors.uuid && <div className="invalid-feedback">{errors.uuid}</div>
                    }
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text">candidateId</span>
                    <input 
                    onChange={handleChange} 
                    onFocus={handleFocus}
                    value={form.candidateId}
                    type="text" className={`form-control ${errors.candidateId ? 'is-invalid' : ''}`} 
                    name="candidateId" placeholder="a1b2c3d4" required/>
                    {
                        errors.candidateId && <div className="invalid-feedback">{errors.candidateId}</div>
                    }
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text">applicationId</span>
                    <input 
                    onChange={handleChange} 
                    onFocus={handleFocus}
                    value={form.applicationId}
                    type="text" className={`form-control ${errors.applicationId ? 'is-invalid' : ''}`}
                    name="applicationId" placeholder="e5f6g7h8" required/>
                    {
                        errors.applicationId && <div className="invalid-feedback">{errors.applicationId}</div>
                    }
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text">Repo URL</span>
                    <input 
                    onChange={handleChange} 
                    onFocus={handleFocus}
                    value={form.repoUrl}
                    type="url" className={`form-control ${errors.repoUrl ? 'is-invalid' : ''}`} 
                    name="repoUrl" placeholder="https://github.com/your-user/your-repo" required/>
                    {
                        errors.repoUrl && <div className="invalid-feedback">{errors.repoUrl}</div>
                    }
                </div>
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

            <CandidateInfoModal fillFormWith={fillFormWith} />
        </div>
    )
}