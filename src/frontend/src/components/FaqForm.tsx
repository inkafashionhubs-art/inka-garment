import type { FaqInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, X } from "lucide-react";
import { useState } from "react";

interface FaqFormProps {
  initial?: { question: string; answer: string };
  onSave: (input: FaqInput) => Promise<void>;
  onCancel: () => void;
  isPending: boolean;
  label: string;
}

export default function FaqForm({
  initial,
  onSave,
  onCancel,
  isPending,
  label,
}: FaqFormProps) {
  const [question, setQuestion] = useState(initial?.question ?? "");
  const [answer, setAnswer] = useState(initial?.answer ?? "");
  const [errors, setErrors] = useState<{ question?: string; answer?: string }>(
    {},
  );

  const validate = () => {
    const e: { question?: string; answer?: string } = {};
    if (!question.trim()) e.question = "Question is required";
    if (!answer.trim()) e.answer = "Answer is required";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (e.question || e.answer) {
      setErrors(e);
      return;
    }
    await onSave({ question: question.trim(), answer: answer.trim() });
  };

  return (
    <div
      data-ocid="admin.faq_form"
      className="border border-primary/30 rounded-xl p-6 bg-card mb-4"
    >
      <h3 className="font-display font-semibold text-foreground mb-5">
        {label}
      </h3>
      <div className="space-y-4 mb-5">
        <div className="space-y-2">
          <Label htmlFor="faq-q">Question *</Label>
          <Input
            id="faq-q"
            data-ocid="admin.faq_question_input"
            value={question}
            onChange={(e) => {
              setQuestion(e.target.value);
              setErrors((prev) => ({ ...prev, question: undefined }));
            }}
            placeholder="How do I track my order?"
          />
          {errors.question && (
            <p
              data-ocid="admin.faq_question_field_error"
              className="text-xs text-destructive"
            >
              {errors.question}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="faq-a">Answer *</Label>
          <Textarea
            id="faq-a"
            data-ocid="admin.faq_answer_input"
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              setErrors((prev) => ({ ...prev, answer: undefined }));
            }}
            rows={4}
            placeholder="You can track your order by visiting..."
          />
          {errors.answer && (
            <p
              data-ocid="admin.faq_answer_field_error"
              className="text-xs text-destructive"
            >
              {errors.answer}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Button
          data-ocid="admin.save_faq_button"
          onClick={handleSubmit}
          disabled={isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          {isPending ? "Saving..." : "Save FAQ"}
        </Button>
        <Button
          data-ocid="admin.cancel_faq_button"
          variant="outline"
          onClick={onCancel}
          disabled={isPending}
        >
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
      </div>
    </div>
  );
}
