'use client';

import { useCallback, useState, useMemo } from 'react';
import { useDropzone } from 'react-dropzone';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  UploadCloud,
  File as FileIcon,
  Loader2,
  Wand2,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { generateAIEnhancedMCQs } from '@/ai/flows/ai-enhanced-mcq-generation';
import { generateRuleBasedMcq } from '@/ai/flows/rule-based-mcq-generation';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  numQuestions: z.number().min(1).max(50),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  timeLimit: z.coerce.number().min(1, 'Time limit must be at least 1 minute.'),
});

type QuizSettings = z.infer<typeof formSchema>;

export default function CreateQuizPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<QuizSettings>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numQuestions: 10,
      difficulty: 'medium',
      timeLimit: 10,
    },
  });

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        if (acceptedFiles[0].type !== 'application/pdf') {
          toast({
            title: 'Invalid file type',
            description: 'Please upload a PDF file.',
            variant: 'destructive',
          });
          return;
        }
        setFile(acceptedFiles[0]);
      }
    },
    [toast]
  );

  const { getRootProps, getInputProps, isDragActive, isDragAccept, isDragReject } =
    useDropzone({
      onDrop,
      accept: { 'application/pdf': ['.pdf'] },
      multiple: false,
    });

  const dropzoneClassName = useMemo(() => {
    const base =
      'border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors duration-300';
    if (isDragAccept) return `${base} border-accent bg-accent/10`;
    if (isDragReject) return `${base} border-destructive bg-destructive/10`;
    if (isDragActive) return `${base} border-primary`;
    return `${base} border-border hover:border-primary/50 bg-secondary/50`;
  }, [isDragActive, isDragAccept, isDragReject]);

  const handleGenerateQuiz = async (values: QuizSettings) => {
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please upload a PDF to generate a quiz.',
        variant: 'destructive',
      });
      return;
    }

    setIsGenerating(true);

    try {
      // In a real app, you would read the PDF content here.
      // e.g., using the 'pdf-parse' library on the server.
      // const fileContent = await file.text(); // Simplified for example

      const text =
        'This is a mock text from the PDF file. It talks about various concepts to generate questions from. For example, React is a JavaScript library for building user interfaces. The capital of France is Paris.';

      let result;
      let generatedViaAI = false;
      try {
        result = await generateAIEnhancedMCQs({
          text: text,
          numQuestions: values.numQuestions,
          difficulty: values.difficulty,
        });
        generatedViaAI = true;
      } catch (error) {
        console.warn(
          'AI-enhanced generation failed, falling back to rule-based generation.',
          error
        );
        const ruleBasedResult = await generateRuleBasedMcq({ text });
        result = {
          questions: ruleBasedResult.questions.map(q => JSON.stringify(q)),
        };
      }

      toast({
        title: generatedViaAI
          ? 'AI-Enhanced Quiz Generated'
          : 'Quiz Generated',
        description: generatedViaAI
          ? "We've used our advanced AI to generate the questions."
          : "We've generated a quiz using our standard engine.",
        variant: 'default',
        className: 'bg-accent text-accent-foreground'
      });

      console.log('Generated Quiz:', result);
      // In a real app, you would save the quiz and redirect.
      router.push(`/quiz/1`);
    } catch (error) {
      console.error('Quiz generation failed:', error);
      toast({
        title: 'Generation Failed',
        description:
          'Something went wrong while generating the quiz. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const removeFile = () => {
    setFile(null);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl">
          Create a New Quiz
        </h1>
        <p className="text-muted-foreground mt-1">
          Upload a PDF document to automatically generate a multiple-choice quiz.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <Card className="lg:col-span-1 shadow-sm">
          <CardHeader>
            <CardTitle>1. Upload PDF</CardTitle>
            <CardDescription>
              Drag & drop or click to upload.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AnimatePresence mode="wait">
              {!file ? (
                <motion.div
                  key="dropzone"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div {...getRootProps()} className={dropzoneClassName}>
                    <input {...getInputProps()} />
                    <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground">
                      {isDragActive
                        ? 'Drop the file here ...'
                        : 'Drag & drop a PDF, or click to select'}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="file-display"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div className="flex items-center justify-between p-3 rounded-lg bg-background border">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <FileIcon className="h-6 w-6 text-primary shrink-0" />
                      <span className="text-sm font-medium truncate">
                        {file.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={removeFile}
                      aria-label="Remove file"
                      className="hover:bg-destructive/10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>2. Configure Quiz</CardTitle>
            <CardDescription>
              Adjust the settings for your generated quiz.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleGenerateQuiz)}
                className="space-y-8"
              >
                <FormField
                  control={form.control}
                  name="numQuestions"
                  render={({ field: { value, onChange } }) => (
                    <FormItem>
                      <FormLabel>Number of Questions: <span className="font-bold text-primary">{value}</span></FormLabel>
                      <FormControl>
                        <Slider
                          min={1}
                          max={50}
                          step={1}
                          value={[value]}
                          onValueChange={vals => onChange(vals[0])}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="difficulty"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Difficulty Level</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select difficulty" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="easy">Easy</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="hard">Hard</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="timeLimit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time Limit (minutes)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={!file || isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Generating Quiz...
                    </>
                  ) : (
                    <>
                      <Wand2 />
                      Generate Quiz
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
