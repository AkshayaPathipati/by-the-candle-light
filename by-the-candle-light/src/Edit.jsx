import './Edit.css';



function Edit() {

    return (
        <>
            <div className='titleDiv'>
                <textarea id="ChapterTitle" rows="1" placeholder='Enter Chapter Title'></textarea>
            </div>
            <textarea id="ChapterContent" rows="50" placeholder='Enter Chapter Content...'></textarea>
        </>
    )
};

export default Edit;