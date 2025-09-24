import UserAvatar from "@/components/global/user-avatar";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormItem,
  FormField,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { commentInsertSchema } from "@/db/schema";
import { trpc } from "@/trpc/client";
import { useUser, useClerk } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = commentInsertSchema.omit({ userId: true });

type CommentFormProps = {
  videoId: string;
  parentId?: string;
  onSuccess?: () => void;
  onCancel?: () => void;
  variant?: "commnet" | "reply";
};

export default function CommentForm({
  videoId,
  onSuccess,
  onCancel,
  parentId,
  variant = "commnet",
}: CommentFormProps) {
  const { user } = useUser();
  const clerk = useClerk();
  const utils = trpc.useUtils();

  const create = trpc.comments.create.useMutation({
    onSuccess: () => {
      utils.comments.getMany.invalidate({ videoId });
      if (parentId) {
        utils.comments.getMany.invalidate({ videoId, parentId });
      }
      form.reset();
      toast.success("Comment Added");
      onSuccess?.();
    },
    onError: (error) => {
      toast.error("Something went wrong");
      if (error.data?.code === "UNAUTHORIZED") {
        clerk.openSignIn();
      }
    },
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      videoId,
      value: "",
      parentId,
    },
  });

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    create.mutate(values);
  };

  const handleCancel = () => {
    form.reset();
    onCancel?.();
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex gap-4 group w-full"
      >
        <UserAvatar
          size={"lg"}
          imageUrl={user?.imageUrl ?? "/user-placeholder.svg"}
          name={user?.username ?? "User"}
        />
        <div className="flex-1">
          <FormField
            control={form.control}
            name="value"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder={
                      variant == "reply"
                        ? "Reply to this comment"
                        : "Add a comment..."
                    }
                    className=" resize-none bg-transparent overflow-hidden min-h-0"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="justify-end gap-2 mt-2 flex">
            {onCancel && (
              <Button variant={"ghost"} onClick={handleCancel} type="button">
                Cancel
              </Button>
            )}
            <Button
              disabled={create.isPending || !form.formState.isValid}
              type="submit"
              size={"sm"}
            >
              {create.isPending ? (
                <Loader2 className="animate-spin" />
              ) : variant == "reply" ? (
                "Reply"
              ) : (
                "Comment"
              )}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
