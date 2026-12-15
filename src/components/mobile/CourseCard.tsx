import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatINR } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

interface CourseCardProps {
  image: string;
  badge?: string;
  title: string;
  instructor?: string;
  language: string;
  price: number;
  originalPrice?: number;
  description?: string;
  onWhatsAppClick?: () => void;
}

export const CourseCard = ({
  image,
  badge,
  title,
  instructor,
  language,
  price,
  originalPrice,
  description,
  onWhatsAppClick,
}: CourseCardProps) => {
  return (
    <Card className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover cursor-pointer">
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover"
        />
        {badge && (
          <Badge className="absolute top-2 left-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
            {badge}
          </Badge>
        )}
        {onWhatsAppClick && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onWhatsAppClick();
            }}
            className="absolute bottom-2 right-2 bg-accent text-accent-foreground p-2 rounded-full hover:bg-accent/90 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
          </button>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-foreground line-clamp-2 mb-2">
          {title}
        </h3>
        {instructor && (
          <p className="text-sm text-muted-foreground mb-2">{instructor}</p>
        )}
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" className="rounded-full text-xs">
            {language}
          </Badge>
        </div>
        {description && (
          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
            {description}
          </p>
        )}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            {formatINR(price)}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatINR(originalPrice)}
            </span>
          )}
          {price > 0 && (
            <span className="text-xs text-muted-foreground">incl. 18% GST</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
