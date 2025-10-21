import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Messages = () => {
  const { t } = useTranslation();

  const conversations = [
    {
      id: 1,
      name: "Bobur",
      avatar:
        "https://www.citypng.com/public/uploads/preview/hd-man-user-illustration-icon-transparent-png-701751694974843ybexneueic.png",
      lastMessage: "Lorem ipsum dolor sit amet.",
      unread: 1,
    },
    {
      id: 2,
      name: "Bobur",
      avatar:
        "https://www.citypng.com/public/uploads/preview/hd-man-user-illustration-icon-transparent-png-701751694974843ybexneueic.png",
      lastMessage: "Lorem ipsum dolor sit amet.",
      unread: 1,
    },
    {
      id: 3,
      name: "Bobur",
      avatar:
        "https://www.citypng.com/public/uploads/preview/hd-man-user-illustration-icon-transparent-png-701751694974843ybexneueic.png",
      lastMessage: "Lorem ipsum dolor sit amet.",
      unread: 1,
    },
  ];

  return (
    <section className="p-4">
      {conversations.map((conv) => (
        <Link
          key={conv.id}
          to={`/chat/${conv.id}`}
          className="flex items-center flex-wrap gap-5 justify-between p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center  space-x-4">
            <img
              className="w-12 h-12 rounded-full object-cover"
              src={conv.avatar}
              alt="User avatar"
            />
            <div>
              <h2 className="font-semibold text-gray-800">{conv.name}</h2>
              <p className="text-gray-600 text-sm">{conv.lastMessage}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
              {conv.unread}
            </div>
            <p className="text-blue-500 font-medium">{t("messages.link")}</p>
          </div>
        </Link>
      ))}
    </section>
  );
};

export default Messages;
