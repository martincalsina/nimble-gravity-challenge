type Props = {
    loading: boolean;
    form: string;
}

export default function SubmitButton({loading, form}: Props) {

    return (
        <>
            {
                !loading
                    ?
                    <button type="submit" form={form} className="btn btn-primary">
                        Submit
                    </button>
                    :
                    <button className="btn btn-primary" type="button" disabled>
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        Loading...
                    </button>
            }
        </>
    )

}