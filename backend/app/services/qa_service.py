from transformers import pipeline

qa_pipeline = pipeline(
    "question-answering",
    model="deepset/roberta-base-squad2"
)


def generate_qa_answer(
    question,
    context
):
    result = qa_pipeline(
        question=question,
        context=context
    )

    return result["answer"]